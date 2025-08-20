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
    """Test the POST and GET /status endpoints"""
    print("\n=== Testing Status Endpoints ===")
    
    # Test POST /status
    try:
        client_name = "test_client"
        post_data = {"client_name": client_name}
        
        print(f"Sending POST request to {API_URL}/status with data: {post_data}")
        post_response = requests.post(f"{API_URL}/status", json=post_data)
        print(f"Status Code: {post_response.status_code}")
        print(f"Response: {post_response.json()}")
        
        assert post_response.status_code == 200, f"Expected status code 200, got {post_response.status_code}"
        assert post_response.json()["client_name"] == client_name, "Client name in response doesn't match"
        assert "id" in post_response.json(), "Response missing 'id' field"
        assert "timestamp" in post_response.json(), "Response missing 'timestamp' field"
        
        print("✅ POST /status: PASSED")
        
        # Test GET /status
        print(f"Sending GET request to {API_URL}/status")
        get_response = requests.get(f"{API_URL}/status")
        print(f"Status Code: {get_response.status_code}")
        print(f"Response contains {len(get_response.json())} status checks")
        
        assert get_response.status_code == 200, f"Expected status code 200, got {get_response.status_code}"
        assert isinstance(get_response.json(), list), "Expected a list response"
        
        # Check if our posted status check is in the response
        found = False
        for status in get_response.json():
            if status["client_name"] == client_name:
                found = True
                break
        
        assert found, f"Could not find our posted status check with client_name '{client_name}'"
        
        print("✅ GET /status: PASSED")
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
        # First, clear any existing status checks to ensure a clean test
        unique_client_name = f"mongodb_test_{int(time.time())}"
        
        # Create a new status check
        post_data = {"client_name": unique_client_name}
        post_response = requests.post(f"{API_URL}/status", json=post_data)
        assert post_response.status_code == 200, f"Failed to create status check: {post_response.status_code}"
        
        # Get the ID of the created status check
        created_id = post_response.json()["id"]
        print(f"Created status check with ID: {created_id}")
        
        # Retrieve all status checks and verify our new one is there
        get_response = requests.get(f"{API_URL}/status")
        assert get_response.status_code == 200, f"Failed to retrieve status checks: {get_response.status_code}"
        
        # Find our status check in the response
        found = False
        for status in get_response.json():
            if status["id"] == created_id:
                found = True
                assert status["client_name"] == unique_client_name, f"Client name mismatch: {status['client_name']} != {unique_client_name}"
                break
        
        assert found, f"Could not find created status check with ID {created_id}"
        
        print("✅ MongoDB Connection: PASSED")
        return True
    except Exception as e:
        print(f"❌ MongoDB Connection Test: FAILED - {str(e)}")
        return False

def test_environment_configuration():
    """Test that the backend is reading environment variables correctly"""
    print("\n=== Testing Environment Configuration ===")
    try:
        # We'll test this indirectly by checking if the MongoDB connection works
        # If the MongoDB connection works, it means the MONGO_URL and DB_NAME env vars are being read correctly
        
        # Create a unique status check
        unique_client_name = f"env_test_{int(time.time())}"
        post_data = {"client_name": unique_client_name}
        post_response = requests.post(f"{API_URL}/status", json=post_data)
        
        assert post_response.status_code == 200, f"Failed to create status check: {post_response.status_code}"
        print(f"Successfully created status check with environment-dependent MongoDB connection")
        
        # Check that we're using the correct API URL from environment
        print(f"Using API URL from environment: {API_URL}")
        assert API_URL == f"{BACKEND_URL}/api", f"API URL mismatch: {API_URL} != {BACKEND_URL}/api"
        
        print("✅ Environment Configuration: PASSED")
        return True
    except Exception as e:
        print(f"❌ Environment Configuration Test: FAILED - {str(e)}")
        return False

def run_all_tests():
    """Run all tests and return overall result"""
    print("\n=== OHA System Backend API Tests ===")
    print(f"Testing backend at: {API_URL}")
    
    # Run all tests
    health_result = test_api_health()
    status_result = test_status_endpoints()
    cors_result = test_cors_configuration()
    mongodb_result = test_mongodb_connection()
    env_result = test_environment_configuration()
    
    # Print summary
    print("\n=== Test Summary ===")
    print(f"API Health Check: {'✅ PASSED' if health_result else '❌ FAILED'}")
    print(f"Status Endpoints: {'✅ PASSED' if status_result else '❌ FAILED'}")
    print(f"CORS Configuration: {'✅ PASSED' if cors_result else '❌ FAILED'}")
    print(f"MongoDB Connection: {'✅ PASSED' if mongodb_result else '❌ FAILED'}")
    print(f"Environment Configuration: {'✅ PASSED' if env_result else '❌ FAILED'}")
    
    # Overall result
    overall_result = all([health_result, status_result, cors_result, mongodb_result, env_result])
    print(f"\nOverall Result: {'✅ PASSED' if overall_result else '❌ FAILED'}")
    
    return overall_result

if __name__ == "__main__":
    run_all_tests()