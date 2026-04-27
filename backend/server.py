from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pathlib import Path
import os
import logging
import uuid
import bcrypt
import jwt
from datetime import datetime, timezone, timedelta

# SQLAlchemy
from sqlalchemy import (
    Column,
    String,
    Boolean,
    Integer,
    Text,
    DateTime,
    create_engine,
    func,
)
from sqlalchemy.orm import declarative_base, sessionmaker

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MySQL connection from env
MYSQL_HOST = os.environ.get('MYSQL_HOST', 'localhost')
MYSQL_PORT = int(os.environ.get('MYSQL_PORT', 3306))
MYSQL_USER = os.environ.get('MYSQL_USER', 'root')
MYSQL_PASSWORD = os.environ.get('MYSQL_PASSWORD', '')
MYSQL_DB = os.environ.get('MYSQL_DB', 'rumahsakit')

# Build SQLAlchemy URL (pymysql driver)
if MYSQL_PASSWORD:
    SQLALCHEMY_DATABASE_URL = f"mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DB}"
else:
    SQLALCHEMY_DATABASE_URL = f"mysql+pymysql://{MYSQL_USER}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DB}"

engine = create_engine(SQLALCHEMY_DATABASE_URL, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

# App + router
app = FastAPI()
api_router = APIRouter(prefix="/api")
security = HTTPBearer()

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

JWT_SECRET = os.environ.get('JWT_SECRET', 'rs-sehat-sentosa-secret-key-2024')
JWT_ALGORITHM = 'HS256'

# ------------------ SQL Models ------------------
class User(Base):
    __tablename__ = 'users'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    username = Column(String(128), unique=True, nullable=False)
    password = Column(String(256), nullable=False)
    role = Column(String(32), default='admin')

class HospitalProfile(Base):
    __tablename__ = 'hospital_profile'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String(256), default='RS Sehat Sentosa')
    history = Column(Text, default='')
    vision = Column(Text, default='')
    mission = Column(Text, default='')
    certifications = Column(Text, default='')
    organization_structure = Column(Text, default='')

class Doctor(Base):
    __tablename__ = 'doctors'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String(256), nullable=False)
    specialization = Column(String(128), default='')
    photo = Column(String(1024), default='')
    schedule = Column(String(256), default='')
    education = Column(String(256), default='')
    bio = Column(Text, default='')
    polyclinic = Column(String(128), default='')
    is_active = Column(Boolean, default=True)

class Service(Base):
    __tablename__ = 'services'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String(256), nullable=False)
    description = Column(Text, default='')
    icon = Column(String(128), default='')
    category = Column(String(128), default='')
    is_active = Column(Boolean, default=True)

class Article(Base):
    __tablename__ = 'articles'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String(512), nullable=False)
    content = Column(Text, default='')
    excerpt = Column(Text, default='')
    image = Column(String(1024), default='')
    category = Column(String(128), default='')
    author = Column(String(128), default='')
    published_at = Column(DateTime, default=func.now())
    is_published = Column(Boolean, default=True)

class FAQ(Base):
    __tablename__ = 'faq'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    question = Column(Text, nullable=False)
    answer = Column(Text, nullable=False)
    order = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)

class Gallery(Base):
    __tablename__ = 'gallery'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String(256), nullable=False)
    url = Column(String(1024), nullable=False)
    media_type = Column(String(32), default='image')
    category = Column(String(128), default='')
    description = Column(Text, default='')
    is_active = Column(Boolean, default=True)

class Contact(Base):
    __tablename__ = 'contact'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    address = Column(Text, default='')
    phone = Column(String(64), default='')
    emergency_phone = Column(String(64), default='')
    email = Column(String(128), default='')
    map_embed = Column(Text, default='')
    social_media = Column(Text, default='')
    operating_hours = Column(Text, default='')

class CSR(Base):
    __tablename__ = 'csr'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String(256), nullable=False)
    description = Column(Text, default='')
    partner = Column(String(256), default='')
    image = Column(String(1024), default='')
    category = Column(String(128), default='')
    is_active = Column(Boolean, default=True)

class EmergencyBanner(Base):
    __tablename__ = 'emergency_banner'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    message = Column(Text, nullable=False)
    is_active = Column(Boolean, default=True)
    type = Column(String(32), default='info')

class Registration(Base):
    __tablename__ = 'registrations'
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    full_name = Column(String(256), nullable=False)
    phone = Column(String(64), default='')
    email = Column(String(128), default='')
    date_of_birth = Column(String(64), default='')
    address = Column(Text, default='')
    polyclinic = Column(String(128), default='')
    doctor_id = Column(String(36), default='')
    preferred_date = Column(String(64), default='')
    notes = Column(Text, default='')
    status = Column(String(64), default='pending')
    created_at = Column(DateTime, default=func.now())

# ------------------ Pydantic Schemas ------------------
class LoginRequest(BaseModel):
    username: str
    password: str

# ------------------ Helpers ------------------
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode(), hashed.encode())

def create_token(user_id: str, role: str) -> str:
    payload = {
        "user_id": user_id,
        "role": role,
        "exp": datetime.now(timezone.utc) + timedelta(hours=24),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

# ------------------ API Endpoints (essential set) ------------------
@api_router.get('/ping')
async def ping():
    return {'ok': True}

@api_router.post('/seed')
def seed_data():
    # create tables and seed minimal data
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        admin = db.query(User).filter_by(username='admin').first()
        if admin:
            return {"message": "Data already seeded"}
        user = User(id=str(uuid.uuid4()), username='admin', password=hash_password('admin123'), role='admin')
        db.add(user)
        # default contact
        contact = Contact(id=str(uuid.uuid4()), address='', phone='', emergency_phone='', email='', map_embed='')
        db.add(contact)
        db.commit()
        return {"message": "Seed created", "admin": {"username": "admin", "password": "admin123"}}
    finally:
        db.close()

@api_router.post('/auth/login')
def login(req: LoginRequest):
    db = SessionLocal()
    try:
        user = db.query(User).filter_by(username=req.username).first()
        if not user or not verify_password(req.password, user.password):
            raise HTTPException(status_code=401, detail='Invalid credentials')
        token = create_token(user.id, user.role)
        return {'token': token, 'user': {'id': user.id, 'username': user.username, 'role': user.role}}
    finally:
        db.close()

@api_router.get('/auth/me')
def me(user=Depends(get_current_user)):
    db = SessionLocal()
    try:
        u = db.query(User).filter_by(id=user['user_id']).first()
        if not u:
            raise HTTPException(status_code=404, detail='User not found')
        return {'id': u.id, 'username': u.username, 'role': u.role}
    finally:
        db.close()

# Doctors list
@api_router.get('/doctors')
def get_doctors(specialization: str = None, search: str = None):
    db = SessionLocal()
    try:
        q = db.query(Doctor).filter(Doctor.is_active == True)
        if specialization and specialization != 'all':
            q = q.filter(Doctor.specialization == specialization)
        if search:
            q = q.filter(Doctor.name.ilike(f"%{search}%") | Doctor.specialization.ilike(f"%{search}%"))
        docs = q.limit(100).all()
        return [
            {k.name: getattr(d, k.name) for k in d.__table__.columns} for d in docs
        ]
    finally:
        db.close()

@api_router.post('/doctors')
def create_doctor(data: dict):
    db = SessionLocal()
    try:
        doc = Doctor(id=str(uuid.uuid4()), **data)
        db.add(doc)
        db.commit()
        return {k.name: getattr(doc, k.name) for k in doc.__table__.columns}
    finally:
        db.close()

@api_router.put('/doctors/{doctor_id}')
def update_doctor(doctor_id: str, data: dict):
    db = SessionLocal()
    try:
        doc = db.query(Doctor).filter_by(id=doctor_id).first()
        if not doc:
            raise HTTPException(status_code=404, detail='Doctor not found')
        for key, val in data.items():
            if hasattr(doc, key):
                setattr(doc, key, val)
        db.commit()
        return {k.name: getattr(doc, k.name) for k in doc.__table__.columns}
    finally:
        db.close()

@api_router.delete('/doctors/{doctor_id}')
def delete_doctor(doctor_id: str):
    db = SessionLocal()
    try:
        db.query(Doctor).filter_by(id=doctor_id).delete()
        db.commit()
        return {'status': 'deleted'}
    finally:
        db.close()

# Contact get/update
@api_router.get('/contact')
def get_contact():
    db = SessionLocal()
    try:
        c = db.query(Contact).first()
        if not c:
            return {}
        return {k.name: getattr(c, k.name) for k in c.__table__.columns}
    finally:
        db.close()

@api_router.put('/contact')
def update_contact(data: dict):
    db = SessionLocal()
    try:
        c = db.query(Contact).first()
        if not c:
            c = Contact(id=str(uuid.uuid4()))
            db.add(c)
        for key, val in data.items():
            if hasattr(c, key):
                setattr(c, key, val)
        db.commit()
        return {k.name: getattr(c, k.name) for k in c.__table__.columns}
    finally:
        db.close()

# Emergency banner
@api_router.get('/emergency-banner')
def get_banner():
    db = SessionLocal()
    try:
        b = db.query(EmergencyBanner).filter_by(is_active=True).first()
        if not b:
            return {}
        return {k.name: getattr(b, k.name) for k in b.__table__.columns}
    finally:
        db.close()

@api_router.put('/emergency-banner')
def update_banner(data: dict):
    db = SessionLocal()
    try:
        b = db.query(EmergencyBanner).first()
        if not b:
            b = EmergencyBanner(id=str(uuid.uuid4()))
            db.add(b)
        for key, val in data.items():
            if hasattr(b, key):
                setattr(b, key, val)
        db.commit()
        return {k.name: getattr(b, k.name) for k in b.__table__.columns}
    finally:
        db.close()

# Patient registration
@api_router.post('/patient-registration')
def create_registration(data: dict):
    db = SessionLocal()
    try:
        r = Registration(id=str(uuid.uuid4()), **data)
        db.add(r)
        db.commit()
        return {k.name: getattr(r, k.name) for k in r.__table__.columns}
    finally:
        db.close()

# Admin stats
@api_router.get('/admin/stats')
def admin_stats():
    db = SessionLocal()
    try:
        doctors_count = db.query(Doctor).filter(Doctor.is_active == True).count()
        services_count = db.query(Service).filter(Service.is_active == True).count()
        articles_count = db.query(Article).filter(Article.is_published == True).count()
        registrations_count = db.query(Registration).count()
        faq_count = db.query(FAQ).filter(FAQ.is_active == True).count()
        gallery_count = db.query(Gallery).filter(Gallery.is_active == True).count()
        return {
            'doctors': doctors_count,
            'services': services_count,
            'articles': articles_count,
            'registrations': registrations_count,
            'faq': faq_count,
            'gallery': gallery_count,
        }
    finally:
        db.close()

# Admin list endpoints (simple)
@api_router.get('/admin/doctors')
def admin_get_doctors():
    db = SessionLocal()
    try:
        docs = db.query(Doctor).all()
        return [{k.name: getattr(d, k.name) for k in d.__table__.columns} for d in docs]
    finally:
        db.close()

# include router and middleware
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event('startup')
def on_startup():
    # Create tables if not exist
    try:
        Base.metadata.create_all(bind=engine)
        logger.info('Tables ensured')
    except Exception as e:
        logger.warning('Could not create tables: %s', e)

@app.on_event('shutdown')
def on_shutdown():
    try:
        engine.dispose()
    except Exception:
        pass
