#!/usr/bin/env python3
import requests
import json
import os
import sys
from dotenv import load_dotenv
import time
from pathlib import Path

# Load environment variables from frontend/.env
frontend_env_path = Path('/app/frontend/.env')
load_dotenv(frontend_env_path)

# Get the backend URL from environment variables
BACKEND_URL = os.environ.get('REACT_APP_BACKEND_URL')
if not BACKEND_URL:
    print("Error: REACT_APP_BACKEND_URL not found in frontend/.env")
    sys.exit(1)

# Ensure the backend URL ends with /api
API_URL = f"{BACKEND_URL}/api"
print(f"Using API URL: {API_URL}")

# Global variables to store created IDs for cleanup
created_ids = {
    'services': [],
    'values': [],
    'team': [],
    'journey': [],
    'case_studies': [],
    'blog': []
}

def test_api_health():
    """Test the root endpoint to ensure basic connectivity"""
    print("\n=== Testing API Health ===")
    try:
        response = requests.get(f"{API_URL}/")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        assert response.status_code == 200, f"Expected status code 200, got {response.status_code}"
        assert response.json() == {"message": "OHA System API"}, "Unexpected response content"
        
        print("✅ API Health Check: PASSED")
        return True
    except Exception as e:
        print(f"❌ API Health Check: FAILED - {str(e)}")
        return False

def test_status_endpoints():
    """Test the GET /status endpoint"""
    print("\n=== Testing Status Endpoints ===")
    
    try:
        # Test GET /status
        print(f"Sending GET request to {API_URL}/status")
        get_response = requests.get(f"{API_URL}/status")
        print(f"Status Code: {get_response.status_code}")
        print(f"Response: {get_response.json()}")
        
        assert get_response.status_code == 200, f"Expected status code 200, got {get_response.status_code}"
        response_data = get_response.json()
        assert "status" in response_data, "Response missing 'status' field"
        assert "timestamp" in response_data, "Response missing 'timestamp' field"
        assert response_data["status"] == "API is running", "Unexpected status message"
        
        print("✅ GET /status: PASSED")
        
        # Test POST /status
        client_name = "oha_test_client"
        post_data = {"client_name": client_name}
        
        print(f"Sending POST request to {API_URL}/status with data: {post_data}")
        post_response = requests.post(f"{API_URL}/status", json=post_data)
        print(f"Status Code: {post_response.status_code}")
        print(f"Response: {post_response.json()}")
        
        assert post_response.status_code == 200, f"Expected status code 200, got {post_response.status_code}"
        post_data_response = post_response.json()
        assert post_data_response["client_name"] == client_name, "Client name in response doesn't match"
        assert "id" in post_data_response, "Response missing 'id' field"
        assert "createdAt" in post_data_response, "Response missing 'createdAt' field"
        
        print("✅ POST /status: PASSED")
        return True
    except Exception as e:
        print(f"❌ Status Endpoints Test: FAILED - {str(e)}")
        return False

def test_cors_configuration():
    """Test CORS configuration by checking response headers"""
    print("\n=== Testing CORS Configuration ===")
    try:
        # Send a request with Origin header to trigger CORS
        headers = {"Origin": "http://example.com"}
        response = requests.get(f"{API_URL}/", headers=headers)
        print(f"Status Code: {response.status_code}")
        print(f"CORS Headers: {response.headers}")
        
        # Check for CORS headers in the response
        assert "Access-Control-Allow-Origin" in response.headers, "Missing Access-Control-Allow-Origin header"
        
        # Test with a POST request to ensure CORS works for different methods
        post_headers = {"Origin": "http://example.com", "Content-Type": "application/json"}
        post_response = requests.post(f"{API_URL}/status", headers=post_headers, json={"client_name": "cors_test"})
        print(f"POST Status Code: {post_response.status_code}")
        print(f"POST CORS Headers: {post_response.headers}")
        
        assert "Access-Control-Allow-Origin" in post_response.headers, "Missing Access-Control-Allow-Origin header in POST response"
        
        print("✅ CORS Configuration: PASSED")
        return True
    except Exception as e:
        print(f"❌ CORS Configuration Test: FAILED - {str(e)}")
        return False

def test_mongodb_connection():
    """Test that the MongoDB connection is working properly"""
    print("\n=== Testing MongoDB Connection ===")
    try:
        # Create a unique status check to test MongoDB persistence
        unique_client_name = f"mongodb_test_{int(time.time())}"
        
        # Create a new status check
        post_data = {"client_name": unique_client_name}
        post_response = requests.post(f"{API_URL}/status", json=post_data)
        assert post_response.status_code == 200, f"Failed to create status check: {post_response.status_code}"
        
        # Get the ID of the created status check
        created_id = post_response.json()["id"]
        print(f"Created status check with ID: {created_id}")
        
        # Test that we can retrieve services (which proves MongoDB is working with default data)
        services_response = requests.get(f"{API_URL}/services")
        assert services_response.status_code == 200, f"Failed to retrieve services: {services_response.status_code}"
        services = services_response.json()
        assert isinstance(services, list), "Services should be a list"
        assert len(services) > 0, "Should have default services data"
        
        # Verify that services have proper UUID structure
        for service in services:
            assert "id" in service, "Service missing ID field"
            assert "title" in service, "Service missing title field"
            assert "createdAt" in service, "Service missing createdAt field"
        
        print("✅ MongoDB Connection: PASSED")
        return True
    except Exception as e:
        print(f"❌ MongoDB Connection Test: FAILED - {str(e)}")
        return False

def test_environment_configuration():
    """Test that the backend is reading environment variables correctly"""
    print("\n=== Testing Environment Configuration ===")
    try:
        # Test that we're using the correct API URL from environment
        print(f"Using API URL from environment: {API_URL}")
        assert API_URL == f"{BACKEND_URL}/api", f"API URL mismatch: {API_URL} != {BACKEND_URL}/api"
        
        # Test basic connectivity to verify environment is working
        response = requests.get(f"{API_URL}/")
        assert response.status_code == 200, f"Failed to connect to API: {response.status_code}"
        
        print("✅ Environment Configuration: PASSED")
        return True
    except Exception as e:
        print(f"❌ Environment Configuration Test: FAILED - {str(e)}")
        return False

def test_services_crud():
    """Test Services CRUD operations"""
    print("\n=== Testing Services CRUD ===")
    try:
        # Test GET /api/services (should have default data)
        print("Testing GET /api/services...")
        get_response = requests.get(f"{API_URL}/services")
        assert get_response.status_code == 200, f"GET failed: {get_response.status_code}"
        services = get_response.json()
        assert isinstance(services, list), "Expected list response"
        print(f"Found {len(services)} existing services")
        
        # Test POST /api/services
        print("Testing POST /api/services...")
        new_service = {
            "title": "AI Automation Testing",
            "description": "Comprehensive AI-powered testing solutions for modern applications.",
            "features": ["Automated Test Generation", "AI-Powered Bug Detection", "Performance Testing", "Security Scanning"],
            "price": "Starting at $12,000",
            "popular": False,
            "icon": "TestTube"
        }
        post_response = requests.post(f"{API_URL}/services", json=new_service)
        assert post_response.status_code == 200, f"POST failed: {post_response.status_code}"
        created_service = post_response.json()
        assert "id" in created_service, "Created service missing ID"
        assert created_service["title"] == new_service["title"], "Title mismatch"
        service_id = created_service["id"]
        created_ids['services'].append(service_id)
        print(f"Created service with ID: {service_id}")
        
        # Test PUT /api/services/{id}
        print("Testing PUT /api/services/{id}...")
        updated_service = new_service.copy()
        updated_service["title"] = "AI Automation Testing - Updated"
        updated_service["price"] = "Starting at $15,000"
        put_response = requests.put(f"{API_URL}/services/{service_id}", json=updated_service)
        assert put_response.status_code == 200, f"PUT failed: {put_response.status_code}"
        
        # Verify update
        get_updated = requests.get(f"{API_URL}/services")
        updated_services = get_updated.json()
        found_updated = False
        for service in updated_services:
            if service["id"] == service_id:
                assert service["title"] == "AI Automation Testing - Updated", "Update not reflected"
                found_updated = True
                break
        assert found_updated, "Updated service not found"
        
        # Test DELETE /api/services/{id}
        print("Testing DELETE /api/services/{id}...")
        delete_response = requests.delete(f"{API_URL}/services/{service_id}")
        assert delete_response.status_code == 200, f"DELETE failed: {delete_response.status_code}"
        
        # Verify deletion
        get_after_delete = requests.get(f"{API_URL}/services")
        services_after_delete = get_after_delete.json()
        for service in services_after_delete:
            assert service["id"] != service_id, "Service not deleted"
        
        created_ids['services'].remove(service_id)
        print("✅ Services CRUD: PASSED")
        return True
    except Exception as e:
        print(f"❌ Services CRUD Test: FAILED - {str(e)}")
        return False

def test_values_crud():
    """Test Values CRUD operations"""
    print("\n=== Testing Values CRUD ===")
    try:
        # Test GET /api/values
        print("Testing GET /api/values...")
        get_response = requests.get(f"{API_URL}/values")
        assert get_response.status_code == 200, f"GET failed: {get_response.status_code}"
        values = get_response.json()
        assert isinstance(values, list), "Expected list response"
        print(f"Found {len(values)} existing values")
        
        # Test POST /api/values
        print("Testing POST /api/values...")
        new_value = {
            "title": "Sustainability",
            "description": "We are committed to environmentally responsible business practices and sustainable technology solutions.",
            "icon": "Leaf"
        }
        post_response = requests.post(f"{API_URL}/values", json=new_value)
        assert post_response.status_code == 200, f"POST failed: {post_response.status_code}"
        created_value = post_response.json()
        assert "id" in created_value, "Created value missing ID"
        value_id = created_value["id"]
        created_ids['values'].append(value_id)
        print(f"Created value with ID: {value_id}")
        
        # Test PUT /api/values/{id}
        print("Testing PUT /api/values/{id}...")
        updated_value = new_value.copy()
        updated_value["description"] = "We prioritize environmental responsibility in all our technology solutions."
        put_response = requests.put(f"{API_URL}/values/{value_id}", json=updated_value)
        assert put_response.status_code == 200, f"PUT failed: {put_response.status_code}"
        
        # Test DELETE /api/values/{id}
        print("Testing DELETE /api/values/{id}...")
        delete_response = requests.delete(f"{API_URL}/values/{value_id}")
        assert delete_response.status_code == 200, f"DELETE failed: {delete_response.status_code}"
        
        created_ids['values'].remove(value_id)
        print("✅ Values CRUD: PASSED")
        return True
    except Exception as e:
        print(f"❌ Values CRUD Test: FAILED - {str(e)}")
        return False

def test_team_crud():
    """Test Team CRUD operations"""
    print("\n=== Testing Team CRUD ===")
    try:
        # Test GET /api/team
        print("Testing GET /api/team...")
        get_response = requests.get(f"{API_URL}/team")
        assert get_response.status_code == 200, f"GET failed: {get_response.status_code}"
        team = get_response.json()
        assert isinstance(team, list), "Expected list response"
        print(f"Found {len(team)} existing team members")
        
        # Test POST /api/team
        print("Testing POST /api/team...")
        new_member = {
            "name": "Alex Johnson",
            "role": "Senior AI Engineer",
            "bio": "Specializes in machine learning algorithms and neural network optimization with 8+ years experience.",
            "image": None
        }
        post_response = requests.post(f"{API_URL}/team", json=new_member)
        assert post_response.status_code == 200, f"POST failed: {post_response.status_code}"
        created_member = post_response.json()
        assert "id" in created_member, "Created member missing ID"
        member_id = created_member["id"]
        created_ids['team'].append(member_id)
        print(f"Created team member with ID: {member_id}")
        
        # Test PUT /api/team/{id}
        print("Testing PUT /api/team/{id}...")
        updated_member = new_member.copy()
        updated_member["role"] = "Lead AI Engineer"
        put_response = requests.put(f"{API_URL}/team/{member_id}", json=updated_member)
        assert put_response.status_code == 200, f"PUT failed: {put_response.status_code}"
        
        # Test DELETE /api/team/{id}
        print("Testing DELETE /api/team/{id}...")
        delete_response = requests.delete(f"{API_URL}/team/{member_id}")
        assert delete_response.status_code == 200, f"DELETE failed: {delete_response.status_code}"
        
        created_ids['team'].remove(member_id)
        print("✅ Team CRUD: PASSED")
        return True
    except Exception as e:
        print(f"❌ Team CRUD Test: FAILED - {str(e)}")
        return False

def test_journey_crud():
    """Test Journey CRUD operations"""
    print("\n=== Testing Journey CRUD ===")
    try:
        # Test GET /api/journey
        print("Testing GET /api/journey...")
        get_response = requests.get(f"{API_URL}/journey")
        assert get_response.status_code == 200, f"GET failed: {get_response.status_code}"
        journey = get_response.json()
        assert isinstance(journey, list), "Expected list response"
        print(f"Found {len(journey)} existing milestones")
        
        # Test POST /api/journey
        print("Testing POST /api/journey...")
        new_milestone = {
            "year": "2025",
            "event": "AI Research Lab Opening",
            "description": "Opened dedicated AI research facility to advance cutting-edge technologies.",
            "achievement": "State-of-the-art research facility"
        }
        post_response = requests.post(f"{API_URL}/journey", json=new_milestone)
        assert post_response.status_code == 200, f"POST failed: {post_response.status_code}"
        created_milestone = post_response.json()
        assert "id" in created_milestone, "Created milestone missing ID"
        milestone_id = created_milestone["id"]
        created_ids['journey'].append(milestone_id)
        print(f"Created milestone with ID: {milestone_id}")
        
        # Test PUT /api/journey/{id}
        print("Testing PUT /api/journey/{id}...")
        updated_milestone = new_milestone.copy()
        updated_milestone["achievement"] = "World-class AI research facility"
        put_response = requests.put(f"{API_URL}/journey/{milestone_id}", json=updated_milestone)
        assert put_response.status_code == 200, f"PUT failed: {put_response.status_code}"
        
        # Test DELETE /api/journey/{id}
        print("Testing DELETE /api/journey/{id}...")
        delete_response = requests.delete(f"{API_URL}/journey/{milestone_id}")
        assert delete_response.status_code == 200, f"DELETE failed: {delete_response.status_code}"
        
        created_ids['journey'].remove(milestone_id)
        print("✅ Journey CRUD: PASSED")
        return True
    except Exception as e:
        print(f"❌ Journey CRUD Test: FAILED - {str(e)}")
        return False

def test_case_studies_crud():
    """Test Case Studies CRUD operations"""
    print("\n=== Testing Case Studies CRUD ===")
    try:
        # Test GET /api/case-studies
        print("Testing GET /api/case-studies...")
        get_response = requests.get(f"{API_URL}/case-studies")
        assert get_response.status_code == 200, f"GET failed: {get_response.status_code}"
        case_studies = get_response.json()
        assert isinstance(case_studies, list), "Expected list response"
        print(f"Found {len(case_studies)} existing case studies")
        
        # Test POST /api/case-studies
        print("Testing POST /api/case-studies...")
        new_case_study = {
            "title": "Healthcare AI Transformation",
            "industry": "Healthcare",
            "challenge": "Streamline patient diagnosis and reduce medical errors through AI assistance.",
            "solution": "Implemented AI-powered diagnostic assistance and patient monitoring systems.",
            "results": [
                {"metric": "Diagnostic Accuracy", "value": "95%"},
                {"metric": "Error Reduction", "value": "60%"},
                {"metric": "Processing Time", "value": "50% faster"}
            ],
            "image": None,
            "testimonial": {
                "text": "The AI system has revolutionized our diagnostic capabilities.",
                "author": "Dr. Maria Garcia, Chief Medical Officer"
            }
        }
        post_response = requests.post(f"{API_URL}/case-studies", json=new_case_study)
        assert post_response.status_code == 200, f"POST failed: {post_response.status_code}"
        created_study = post_response.json()
        assert "id" in created_study, "Created case study missing ID"
        study_id = created_study["id"]
        created_ids['case_studies'].append(study_id)
        print(f"Created case study with ID: {study_id}")
        
        # Test PUT /api/case-studies/{id}
        print("Testing PUT /api/case-studies/{id}...")
        updated_study = new_case_study.copy()
        updated_study["title"] = "Healthcare AI Transformation - Phase 2"
        put_response = requests.put(f"{API_URL}/case-studies/{study_id}", json=updated_study)
        assert put_response.status_code == 200, f"PUT failed: {put_response.status_code}"
        
        # Test DELETE /api/case-studies/{id}
        print("Testing DELETE /api/case-studies/{id}...")
        delete_response = requests.delete(f"{API_URL}/case-studies/{study_id}")
        assert delete_response.status_code == 200, f"DELETE failed: {delete_response.status_code}"
        
        created_ids['case_studies'].remove(study_id)
        print("✅ Case Studies CRUD: PASSED")
        return True
    except Exception as e:
        print(f"❌ Case Studies CRUD Test: FAILED - {str(e)}")
        return False

def test_blog_crud():
    """Test Blog CRUD operations"""
    print("\n=== Testing Blog CRUD ===")
    try:
        # Test GET /api/blog
        print("Testing GET /api/blog...")
        get_response = requests.get(f"{API_URL}/blog")
        assert get_response.status_code == 200, f"GET failed: {get_response.status_code}"
        blog_posts = get_response.json()
        assert isinstance(blog_posts, list), "Expected list response"
        print(f"Found {len(blog_posts)} existing blog posts")
        
        # Test POST /api/blog
        print("Testing POST /api/blog...")
        new_blog_post = {
            "title": "Machine Learning in Enterprise: Best Practices for 2025",
            "excerpt": "Explore the latest trends and best practices for implementing machine learning solutions in enterprise environments.",
            "content": "As we move into 2025, machine learning continues to transform how enterprises operate...",
            "author": "Alex Johnson",
            "date": "2025-01-15",
            "readTime": "7 min read",
            "category": "Machine Learning",
            "image": None,
            "featured": False
        }
        post_response = requests.post(f"{API_URL}/blog", json=new_blog_post)
        assert post_response.status_code == 200, f"POST failed: {post_response.status_code}"
        created_post = post_response.json()
        assert "id" in created_post, "Created blog post missing ID"
        post_id = created_post["id"]
        created_ids['blog'].append(post_id)
        print(f"Created blog post with ID: {post_id}")
        
        # Test PUT /api/blog/{id}
        print("Testing PUT /api/blog/{id}...")
        updated_post = new_blog_post.copy()
        updated_post["featured"] = True
        updated_post["readTime"] = "8 min read"
        put_response = requests.put(f"{API_URL}/blog/{post_id}", json=updated_post)
        assert put_response.status_code == 200, f"PUT failed: {put_response.status_code}"
        
        # Test DELETE /api/blog/{id}
        print("Testing DELETE /api/blog/{id}...")
        delete_response = requests.delete(f"{API_URL}/blog/{post_id}")
        assert delete_response.status_code == 200, f"DELETE failed: {delete_response.status_code}"
        
        created_ids['blog'].remove(post_id)
        print("✅ Blog CRUD: PASSED")
        return True
    except Exception as e:
        print(f"❌ Blog CRUD Test: FAILED - {str(e)}")
        return False

def test_page_content():
    """Test Page Content operations"""
    print("\n=== Testing Page Content ===")
    try:
        # Test GET /api/pages/{page_name}
        print("Testing GET /api/pages/home...")
        get_response = requests.get(f"{API_URL}/pages/home")
        assert get_response.status_code == 200, f"GET failed: {get_response.status_code}"
        page_content = get_response.json()
        assert "page" in page_content, "Response missing 'page' field"
        print(f"Retrieved page content for: {page_content.get('page', 'unknown')}")
        
        # Test PUT /api/pages/{page_name}
        print("Testing PUT /api/pages/test-page...")
        test_content = {
            "title": "Test Page Title",
            "subtitle": "This is a test page subtitle",
            "description": "Test page description for API testing"
        }
        put_response = requests.put(f"{API_URL}/pages/test-page", json=test_content)
        assert put_response.status_code == 200, f"PUT failed: {put_response.status_code}"
        
        # Verify the content was saved
        verify_response = requests.get(f"{API_URL}/pages/test-page")
        assert verify_response.status_code == 200, f"Verification GET failed: {verify_response.status_code}"
        saved_content = verify_response.json()
        assert saved_content["page"] == "test-page", "Page name mismatch"
        assert saved_content["content"]["title"] == test_content["title"], "Content not saved correctly"
        
        print("✅ Page Content: PASSED")
        return True
    except Exception as e:
        print(f"❌ Page Content Test: FAILED - {str(e)}")
        return False

def test_contact_info():
    """Test Contact Info operations"""
    print("\n=== Testing Contact Info ===")
    try:
        # Test GET /api/contact
        print("Testing GET /api/contact...")
        get_response = requests.get(f"{API_URL}/contact")
        assert get_response.status_code == 200, f"GET failed: {get_response.status_code}"
        contact_info = get_response.json()
        print(f"Retrieved contact info with email: {contact_info.get('email', 'N/A')}")
        
        # Test PUT /api/contact
        print("Testing PUT /api/contact...")
        updated_contact = {
            "email": "contact@ohasystem.com",
            "phone": "+1 (555) 987-6543",
            "address": "456 Tech Boulevard, Innovation City, IC 54321",
            "businessHours": "Monday - Friday: 8:00 AM - 7:00 PM EST",
            "socialMedia": {
                "linkedin": "https://linkedin.com/company/ohasystem",
                "twitter": "https://twitter.com/ohasystem",
                "facebook": "https://facebook.com/ohasystem"
            }
        }
        put_response = requests.put(f"{API_URL}/contact", json=updated_contact)
        assert put_response.status_code == 200, f"PUT failed: {put_response.status_code}"
        
        # Verify the update
        verify_response = requests.get(f"{API_URL}/contact")
        assert verify_response.status_code == 200, f"Verification GET failed: {verify_response.status_code}"
        updated_info = verify_response.json()
        assert updated_info["email"] == updated_contact["email"], "Email not updated"
        assert updated_info["phone"] == updated_contact["phone"], "Phone not updated"
        
        print("✅ Contact Info: PASSED")
        return True
    except Exception as e:
        print(f"❌ Contact Info Test: FAILED - {str(e)}")
        return False

def test_database_management():
    """Test Database Management endpoints"""
    print("\n=== Testing Database Management ===")
    try:
        # Test GET /api/database/overview
        print("Testing GET /api/database/overview...")
        overview_response = requests.get(f"{API_URL}/database/overview")
        assert overview_response.status_code == 200, f"Overview GET failed: {overview_response.status_code}"
        overview = overview_response.json()
        assert isinstance(overview, dict), "Expected dict response"
        print(f"Database overview contains {len(overview)} collections")
        
        # Test GET /api/database/{collection} for services
        print("Testing GET /api/database/services...")
        collection_response = requests.get(f"{API_URL}/database/services")
        assert collection_response.status_code == 200, f"Collection GET failed: {collection_response.status_code}"
        collection_data = collection_response.json()
        assert "collection" in collection_data, "Response missing 'collection' field"
        assert "data" in collection_data, "Response missing 'data' field"
        assert "count" in collection_data, "Response missing 'count' field"
        assert collection_data["collection"] == "services", "Collection name mismatch"
        
        # Test invalid collection
        print("Testing GET /api/database/invalid-collection...")
        invalid_response = requests.get(f"{API_URL}/database/invalid-collection")
        assert invalid_response.status_code == 404, f"Expected 404 for invalid collection, got {invalid_response.status_code}"
        
        print("✅ Database Management: PASSED")
        return True
    except Exception as e:
        print(f"❌ Database Management Test: FAILED - {str(e)}")
        return False

def run_all_tests():
    """Run all tests and return overall result"""
    print("\n=== OHA System MongoDB CRUD API Tests ===")
    print(f"Testing backend at: {API_URL}")
    
    # Run all tests
    health_result = test_api_health()
    status_result = test_status_endpoints()
    cors_result = test_cors_configuration()
    mongodb_result = test_mongodb_connection()
    env_result = test_environment_configuration()
    
    # CRUD Tests
    services_result = test_services_crud()
    values_result = test_values_crud()
    team_result = test_team_crud()
    journey_result = test_journey_crud()
    case_studies_result = test_case_studies_crud()
    blog_result = test_blog_crud()
    page_content_result = test_page_content()
    contact_result = test_contact_info()
    database_result = test_database_management()
    
    # Print summary
    print("\n=== Test Summary ===")
    print(f"API Health Check: {'✅ PASSED' if health_result else '❌ FAILED'}")
    print(f"Status Endpoints: {'✅ PASSED' if status_result else '❌ FAILED'}")
    print(f"CORS Configuration: {'✅ PASSED' if cors_result else '❌ FAILED'}")
    print(f"MongoDB Connection: {'✅ PASSED' if mongodb_result else '❌ FAILED'}")
    print(f"Environment Configuration: {'✅ PASSED' if env_result else '❌ FAILED'}")
    print(f"Services CRUD: {'✅ PASSED' if services_result else '❌ FAILED'}")
    print(f"Values CRUD: {'✅ PASSED' if values_result else '❌ FAILED'}")
    print(f"Team CRUD: {'✅ PASSED' if team_result else '❌ FAILED'}")
    print(f"Journey CRUD: {'✅ PASSED' if journey_result else '❌ FAILED'}")
    print(f"Case Studies CRUD: {'✅ PASSED' if case_studies_result else '❌ FAILED'}")
    print(f"Blog CRUD: {'✅ PASSED' if blog_result else '❌ FAILED'}")
    print(f"Page Content: {'✅ PASSED' if page_content_result else '❌ FAILED'}")
    print(f"Contact Info: {'✅ PASSED' if contact_result else '❌ FAILED'}")
    print(f"Database Management: {'✅ PASSED' if database_result else '❌ FAILED'}")
    
    # Overall result
    all_results = [
        health_result, status_result, cors_result, mongodb_result, env_result,
        services_result, values_result, team_result, journey_result, 
        case_studies_result, blog_result, page_content_result, contact_result, database_result
    ]
    overall_result = all(all_results)
    
    print(f"\nOverall Result: {'✅ PASSED' if overall_result else '❌ FAILED'}")
    
    # Cleanup any remaining test data
    cleanup_test_data()
    
    return overall_result

def cleanup_test_data():
    """Clean up any test data that wasn't deleted during testing"""
    print("\n=== Cleaning up test data ===")
    for collection, ids in created_ids.items():
        for test_id in ids:
            try:
                endpoint = collection.replace('_', '-')  # case_studies -> case-studies
                requests.delete(f"{API_URL}/{endpoint}/{test_id}")
                print(f"Cleaned up {collection} item: {test_id}")
            except:
                pass  # Ignore cleanup errors

if __name__ == "__main__":
    run_all_tests()