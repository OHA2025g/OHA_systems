from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
from datetime import datetime
import uuid

app = FastAPI()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
MONGO_URL = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
DB_NAME = os.environ.get('DB_NAME', 'oha_system')

client = MongoClient(MONGO_URL)
db = client[DB_NAME]

# Pydantic Models
class PageContent(BaseModel):
    page: str
    content: Dict[str, Any]
    
class ContactInfo(BaseModel):
    email: str
    phone: str
    address: str
    businessHours: str
    socialMedia: Dict[str, str]

class Service(BaseModel):
    title: str
    description: str
    features: List[str]
    price: Optional[str] = None
    popular: Optional[bool] = False
    icon: Optional[str] = "Brain"

class Value(BaseModel):
    title: str
    description: str
    icon: Optional[str] = "Target"

class TeamMember(BaseModel):
    name: str
    role: str
    bio: Optional[str] = None
    image: Optional[str] = None

class JourneyMilestone(BaseModel):
    year: str
    event: str
    description: Optional[str] = None
    achievement: Optional[str] = None

class CaseStudy(BaseModel):
    title: str
    industry: str
    challenge: str
    solution: Optional[str] = None
    results: Optional[List[Dict[str, str]]] = []
    image: Optional[str] = None
    testimonial: Optional[Dict[str, str]] = None

class BlogPost(BaseModel):
    title: str
    excerpt: str
    content: Optional[str] = None
    author: str
    date: str
    readTime: Optional[str] = None
    category: Optional[str] = None
    image: Optional[str] = None
    featured: Optional[bool] = False

# Helper function to add metadata
def add_metadata(data: dict) -> dict:
    data['id'] = str(uuid.uuid4())
    data['createdAt'] = datetime.now().isoformat()
    data['updatedAt'] = datetime.now().isoformat()
    return data

def update_metadata(data: dict) -> dict:
    data['updatedAt'] = datetime.now().isoformat()
    return data

# Initialize default data
def initialize_default_data():
    # Initialize services
    if db.services.count_documents({}) == 0:
        default_services = [
            {
                "title": "Agentic AI Solutions",
                "description": "Implement autonomous AI agents that revolutionize your business processes.",
                "features": ["Custom AI Agent Development", "Process Automation", "Intelligent Decision Making", "Real-time Analytics", "24/7 AI Support Systems"],
                "price": "Starting at $15,000",
                "popular": True,
                "icon": "Brain"
            },
            {
                "title": "IT Consulting",
                "description": "Comprehensive technology strategy and infrastructure modernization.",
                "features": ["Technology Assessment", "Infrastructure Planning", "Security Implementation", "Cloud Migration", "System Integration"],
                "price": "Starting at $5,000",
                "popular": False,
                "icon": "Shield"
            },
            {
                "title": "Business Strategy",
                "description": "Data-driven strategic planning for accelerated growth and efficiency.",
                "features": ["Strategic Planning", "Market Analysis", "Performance Optimization", "Growth Strategy", "ROI Maximization"],
                "price": "Starting at $8,000",
                "popular": False,
                "icon": "Target"
            }
        ]
        for service in default_services:
            db.services.insert_one(add_metadata(service))
    
    # Initialize values
    if db.values.count_documents({}) == 0:
        default_values = [
            {
                "title": "Innovation",
                "description": "We stay at the forefront of technology to deliver cutting-edge solutions.",
                "icon": "Lightbulb"
            },
            {
                "title": "Excellence",
                "description": "We deliver superior quality in every project, exceeding expectations.",
                "icon": "Award"
            },
            {
                "title": "Integrity", 
                "description": "We operate with transparency, honesty, and ethical business practices.",
                "icon": "Shield"
            }
        ]
        for value in default_values:
            db.values.insert_one(add_metadata(value))
    
    # Initialize team
    if db.team.count_documents({}) == 0:
        default_team = [
            {
                "name": "Sarah Chen",
                "role": "CEO & AI Strategy Lead",
                "bio": "20+ years in enterprise technology and AI implementation.",
                "image": None
            },
            {
                "name": "Michael Rodriguez",
                "role": "CTO & Solutions Architect", 
                "bio": "Expert in system architecture and AI integration.",
                "image": None
            },
            {
                "name": "Dr. Emily Watson",
                "role": "Head of AI Research",
                "bio": "PhD in Machine Learning with 15+ years in AI development.",
                "image": None
            }
        ]
        for member in default_team:
            db.team.insert_one(add_metadata(member))
    
    # Initialize journey
    if db.journey.count_documents({}) == 0:
        default_journey = [
            {
                "year": "2024",
                "event": "Global Expansion",
                "description": "Expanded operations to serve clients across three continents.",
                "achievement": "Served 500+ global clients"
            },
            {
                "year": "2023", 
                "event": "AI Innovation Award",
                "description": "Recognized for breakthrough AI solutions in business automation.",
                "achievement": "Industry recognition"
            },
            {
                "year": "2022",
                "event": "Company Founded",
                "description": "Started with a vision to democratize AI for businesses.",
                "achievement": "First AI solution deployed"
            }
        ]
        for milestone in default_journey:
            db.journey.insert_one(add_metadata(milestone))
    
    # Initialize case studies  
    if db.case_studies.count_documents({}) == 0:
        default_case_studies = [
            {
                "title": "Manufacturing Efficiency Revolution",
                "industry": "Manufacturing",
                "challenge": "Reduce production downtime and optimize workflow efficiency.",
                "solution": "Implemented AI-powered predictive maintenance and workflow optimization.",
                "results": [
                    {"metric": "Downtime Reduction", "value": "75%"},
                    {"metric": "Efficiency Increase", "value": "40%"},
                    {"metric": "Cost Savings", "value": "$2.5M annually"}
                ],
                "image": None,
                "testimonial": {
                    "text": "OHA transformed our operations beyond expectations.",
                    "author": "John Smith, Operations Director"
                }
            }
        ]
        for study in default_case_studies:
            db.case_studies.insert_one(add_metadata(study))
    
    # Initialize blog posts
    if db.blog.count_documents({}) == 0:
        default_blog = [
            {
                "title": "The Future of AI in Business Automation",
                "excerpt": "Discover how AI is reshaping business processes and driving unprecedented efficiency gains.",
                "content": "Full blog content here...",
                "author": "Sarah Chen",
                "date": "2024-01-15",
                "readTime": "5 min read",
                "category": "AI Trends",
                "featured": True
            },
            {
                "title": "Implementing AI: A Step-by-Step Guide",
                "excerpt": "Your roadmap to successful AI implementation in your organization.",
                "content": "Full blog content here...",
                "author": "Michael Rodriguez", 
                "date": "2024-01-10",
                "readTime": "8 min read",
                "category": "Implementation",
                "featured": False
            }
        ]
        for post in default_blog:
            db.blog.insert_one(add_metadata(post))
    
    # Initialize contact info
    if db.contact.count_documents({}) == 0:
        default_contact = {
            "email": "info@ohasystem.com",
            "phone": "+1 (555) 123-4567",
            "address": "123 Innovation Drive, Tech City, TC 12345",
            "businessHours": "Monday - Friday: 9:00 AM - 6:00 PM EST",
            "socialMedia": {
                "linkedin": "https://linkedin.com/company/ohasystem",
                "twitter": "https://twitter.com/ohasystem"
            }
        }
        db.contact.insert_one(add_metadata(default_contact))

# Basic routes
@app.get("/api/")
def read_root():
    return {"message": "OHA System API"}

@app.get("/api/status")
def get_status():
    return {"status": "API is running", "timestamp": datetime.now().isoformat()}

@app.post("/api/status")
def post_status(data: dict):
    status_entry = add_metadata({
        "client_name": data.get("client_name", "unknown"),
        "status": "active"
    })
    result = db.status_logs.insert_one(status_entry)
    return {"id": str(result.inserted_id), "status": "recorded"}

# Page Content CRUD
@app.get("/api/pages/{page_name}")
def get_page_content(page_name: str):
    page = db.pages.find_one({"page": page_name})
    if page:
        page['_id'] = str(page['_id'])
        return page
    return {"page": page_name, "content": {}}

@app.put("/api/pages/{page_name}")
def update_page_content(page_name: str, content: Dict[str, Any]):
    existing = db.pages.find_one({"page": page_name})
    if existing:
        db.pages.update_one(
            {"page": page_name},
            {"$set": update_metadata({"content": content})}
        )
    else:
        db.pages.insert_one(add_metadata({"page": page_name, "content": content}))
    return {"success": True}

# Services CRUD
@app.get("/api/services")
def get_services():
    services = list(db.services.find())
    for service in services:
        service.pop('_id', None)  # Remove MongoDB _id
    return services

@app.post("/api/services")
def create_service(service: Service):
    service_dict = service.dict()
    service_dict = add_metadata(service_dict)
    db.services.insert_one(service_dict)
    service_dict.pop('_id', None)  # Remove MongoDB _id
    return service_dict

@app.put("/api/services/{service_id}")
def update_service(service_id: str, service: Service):
    service_dict = service.dict()
    result = db.services.update_one(
        {"_id": service_id} if len(service_id) == 24 else {"id": service_id},
        {"$set": update_metadata(service_dict)}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"success": True}

@app.delete("/api/services/{service_id}")
def delete_service(service_id: str):
    result = db.services.delete_one(
        {"_id": service_id} if len(service_id) == 24 else {"id": service_id}
    )
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"success": True}

# Values CRUD
@app.get("/api/values")
def get_values():
    values = list(db.values.find())
    for value in values:
        value['id'] = str(value.pop('_id'))
    return values

@app.post("/api/values")
def create_value(value: Value):
    value_dict = value.dict()
    result = db.values.insert_one(add_metadata(value_dict))
    value_dict['id'] = str(result.inserted_id)
    return value_dict

@app.put("/api/values/{value_id}")
def update_value(value_id: str, value: Value):
    value_dict = value.dict()
    result = db.values.update_one(
        {"_id": value_id} if len(value_id) == 24 else {"id": value_id},
        {"$set": update_metadata(value_dict)}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Value not found")
    return {"success": True}

@app.delete("/api/values/{value_id}")
def delete_value(value_id: str):
    result = db.values.delete_one(
        {"_id": value_id} if len(value_id) == 24 else {"id": value_id}
    )
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Value not found")
    return {"success": True}

# Team CRUD
@app.get("/api/team")
def get_team():
    team = list(db.team.find())
    for member in team:
        member['id'] = str(member.pop('_id'))
    return team

@app.post("/api/team")
def create_team_member(member: TeamMember):
    member_dict = member.dict()
    result = db.team.insert_one(add_metadata(member_dict))
    member_dict['id'] = str(result.inserted_id)
    return member_dict

@app.put("/api/team/{member_id}")
def update_team_member(member_id: str, member: TeamMember):
    member_dict = member.dict()
    result = db.team.update_one(
        {"_id": member_id} if len(member_id) == 24 else {"id": member_id},
        {"$set": update_metadata(member_dict)}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Team member not found")
    return {"success": True}

@app.delete("/api/team/{member_id}")
def delete_team_member(member_id: str):
    result = db.team.delete_one(
        {"_id": member_id} if len(member_id) == 24 else {"id": member_id}
    )
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Team member not found")
    return {"success": True}

# Journey CRUD
@app.get("/api/journey")
def get_journey():
    journey = list(db.journey.find().sort("year", -1))
    for milestone in journey:
        milestone['id'] = str(milestone.pop('_id'))
    return journey

@app.post("/api/journey")
def create_milestone(milestone: JourneyMilestone):
    milestone_dict = milestone.dict()
    result = db.journey.insert_one(add_metadata(milestone_dict))
    milestone_dict['id'] = str(result.inserted_id)
    return milestone_dict

@app.put("/api/journey/{milestone_id}")
def update_milestone(milestone_id: str, milestone: JourneyMilestone):
    milestone_dict = milestone.dict()
    result = db.journey.update_one(
        {"_id": milestone_id} if len(milestone_id) == 24 else {"id": milestone_id},
        {"$set": update_metadata(milestone_dict)}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Milestone not found")
    return {"success": True}

@app.delete("/api/journey/{milestone_id}")
def delete_milestone(milestone_id: str):
    result = db.journey.delete_one(
        {"_id": milestone_id} if len(milestone_id) == 24 else {"id": milestone_id}
    )
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Milestone not found")
    return {"success": True}

# Case Studies CRUD
@app.get("/api/case-studies")
def get_case_studies():
    case_studies = list(db.case_studies.find())
    for study in case_studies:
        study['id'] = str(study.pop('_id'))
    return case_studies

@app.post("/api/case-studies")
def create_case_study(study: CaseStudy):
    study_dict = study.dict()
    result = db.case_studies.insert_one(add_metadata(study_dict))
    study_dict['id'] = str(result.inserted_id)
    return study_dict

@app.put("/api/case-studies/{study_id}")
def update_case_study(study_id: str, study: CaseStudy):
    study_dict = study.dict()
    result = db.case_studies.update_one(
        {"_id": study_id} if len(study_id) == 24 else {"id": study_id},
        {"$set": update_metadata(study_dict)}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Case study not found")
    return {"success": True}

@app.delete("/api/case-studies/{study_id}")
def delete_case_study(study_id: str):
    result = db.case_studies.delete_one(
        {"_id": study_id} if len(study_id) == 24 else {"id": study_id}
    )
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Case study not found")
    return {"success": True}

# Blog CRUD
@app.get("/api/blog")
def get_blog_posts():
    posts = list(db.blog.find().sort("date", -1))
    for post in posts:
        post['id'] = str(post.pop('_id'))
    return posts

@app.post("/api/blog")
def create_blog_post(post: BlogPost):
    post_dict = post.dict()
    result = db.blog.insert_one(add_metadata(post_dict))
    post_dict['id'] = str(result.inserted_id)
    return post_dict

@app.put("/api/blog/{post_id}")
def update_blog_post(post_id: str, post: BlogPost):
    post_dict = post.dict()
    result = db.blog.update_one(
        {"_id": post_id} if len(post_id) == 24 else {"id": post_id},
        {"$set": update_metadata(post_dict)}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return {"success": True}

@app.delete("/api/blog/{post_id}")
def delete_blog_post(post_id: str):
    result = db.blog.delete_one(
        {"_id": post_id} if len(post_id) == 24 else {"id": post_id}
    )
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return {"success": True}

# Contact Info CRUD
@app.get("/api/contact")
def get_contact_info():
    contact = db.contact.find_one()
    if contact:
        contact['id'] = str(contact.pop('_id'))
        return contact
    return {}

@app.put("/api/contact")
def update_contact_info(contact: ContactInfo):
    contact_dict = contact.dict()
    existing = db.contact.find_one()
    if existing:
        db.contact.update_one(
            {"_id": existing["_id"]},
            {"$set": update_metadata(contact_dict)}
        )
    else:
        db.contact.insert_one(add_metadata(contact_dict))
    return {"success": True}

# Database overview endpoint
@app.get("/api/database/overview")
def get_database_overview():
    collections = db.list_collection_names()
    overview = {}
    
    for collection_name in collections:
        collection = db[collection_name]
        count = collection.count_documents({})
        sample = list(collection.find().limit(3))
        
        for doc in sample:
            doc['_id'] = str(doc['_id'])
            
        overview[collection_name] = {
            "count": count,
            "sample": sample
        }
    
    return overview

@app.get("/api/database/{collection}")
def get_collection_data(collection: str, limit: int = 100):
    if collection not in db.list_collection_names():
        raise HTTPException(status_code=404, detail="Collection not found")
    
    data = list(db[collection].find().limit(limit))
    for doc in data:
        doc['_id'] = str(doc['_id'])
    
    return {"collection": collection, "data": data, "count": len(data)}

# Initialize data on startup
@app.on_event("startup")
async def startup_event():
    initialize_default_data()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
