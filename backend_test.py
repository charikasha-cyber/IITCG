#!/usr/bin/env python3
"""
Backend API Testing for IITCG Consulting Website
Tests all API endpoints with proper validation and error handling
"""

import requests
import json
import sys
from datetime import datetime

# Base URL from environment
BASE_URL = "https://digital-systems-lab-2.preview.emergentagent.com/api"

def test_health_endpoint():
    """Test GET /api/health endpoint"""
    print("\n=== Testing GET /api/health ===")
    try:
        response = requests.get(f"{BASE_URL}/health", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if 'status' in data and data['status'] == 'ok' and 'timestamp' in data:
                print("✅ Health endpoint working correctly")
                return True
            else:
                print("❌ Health endpoint response format incorrect")
                return False
        else:
            print(f"❌ Health endpoint failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Health endpoint error: {str(e)}")
        return False

def test_create_lead():
    """Test POST /api/leads endpoint"""
    print("\n=== Testing POST /api/leads ===")
    
    # Test valid lead creation
    lead_data = {
        "name": "John Smith",
        "email": "john.smith@techcorp.com",
        "company": "TechCorp Solutions",
        "phone": "+1-555-0123",
        "service": "AI Consulting",
        "message": "We need help implementing AI solutions for our customer service platform."
    }
    
    try:
        response = requests.post(f"{BASE_URL}/leads", json=lead_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 201:
            data = response.json()
            if data.get('success') and 'data' in data and 'id' in data['data']:
                print("✅ Lead creation working correctly")
                lead_success = True
            else:
                print("❌ Lead creation response format incorrect")
                lead_success = False
        else:
            print(f"❌ Lead creation failed with status {response.status_code}")
            lead_success = False
            
    except Exception as e:
        print(f"❌ Lead creation error: {str(e)}")
        lead_success = False
    
    # Test validation - missing name
    print("\n--- Testing lead validation (missing name) ---")
    invalid_data = {"email": "test@example.com", "company": "Test Corp"}
    
    try:
        response = requests.post(f"{BASE_URL}/leads", json=invalid_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 400:
            print("✅ Lead validation working correctly")
            validation_success = True
        else:
            print(f"❌ Lead validation failed - expected 400, got {response.status_code}")
            validation_success = False
            
    except Exception as e:
        print(f"❌ Lead validation error: {str(e)}")
        validation_success = False
    
    return lead_success and validation_success

def test_contact_form():
    """Test POST /api/contact endpoint"""
    print("\n=== Testing POST /api/contact ===")
    
    # Test valid contact submission
    contact_data = {
        "name": "Sarah Johnson",
        "email": "sarah.johnson@innovate.com",
        "company": "Innovate Industries",
        "message": "I would like to discuss your cloud migration services for our enterprise infrastructure."
    }
    
    try:
        response = requests.post(f"{BASE_URL}/contact", json=contact_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 201:
            data = response.json()
            if data.get('success') and 'data' in data and 'id' in data['data']:
                print("✅ Contact form working correctly")
                contact_success = True
            else:
                print("❌ Contact form response format incorrect")
                contact_success = False
        else:
            print(f"❌ Contact form failed with status {response.status_code}")
            contact_success = False
            
    except Exception as e:
        print(f"❌ Contact form error: {str(e)}")
        contact_success = False
    
    # Test validation - missing message
    print("\n--- Testing contact validation (missing message) ---")
    invalid_data = {"name": "Test User", "email": "test@example.com"}
    
    try:
        response = requests.post(f"{BASE_URL}/contact", json=invalid_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 400:
            print("✅ Contact validation working correctly")
            validation_success = True
        else:
            print(f"❌ Contact validation failed - expected 400, got {response.status_code}")
            validation_success = False
            
    except Exception as e:
        print(f"❌ Contact validation error: {str(e)}")
        validation_success = False
    
    return contact_success and validation_success

def test_get_blogs():
    """Test GET /api/blogs endpoint"""
    print("\n=== Testing GET /api/blogs ===")
    try:
        response = requests.get(f"{BASE_URL}/blogs", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response length: {len(response.text)} characters")
        
        if response.status_code == 200:
            data = response.json()
            if data.get('success') and 'data' in data and isinstance(data['data'], list):
                blogs = data['data']
                print(f"Number of blogs returned: {len(blogs)}")
                
                if len(blogs) >= 6:  # Should have 6 seeded blogs
                    # Check blog structure
                    first_blog = blogs[0]
                    required_fields = ['id', 'title', 'excerpt', 'category', 'author', 'readTime']
                    if all(field in first_blog for field in required_fields):
                        print("✅ Blogs endpoint working correctly")
                        return True
                    else:
                        print("❌ Blog structure missing required fields")
                        return False
                else:
                    print(f"❌ Expected at least 6 blogs, got {len(blogs)}")
                    return False
            else:
                print("❌ Blogs response format incorrect")
                return False
        else:
            print(f"❌ Blogs endpoint failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Blogs endpoint error: {str(e)}")
        return False

def test_newsletter_signup():
    """Test POST /api/newsletter endpoint"""
    print("\n=== Testing POST /api/newsletter ===")
    
    # Test valid newsletter signup
    newsletter_data = {
        "email": "newsletter.subscriber@example.com"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/newsletter", json=newsletter_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 201:
            data = response.json()
            if data.get('success') and 'data' in data and 'id' in data['data']:
                print("✅ Newsletter signup working correctly")
                newsletter_success = True
            else:
                print("❌ Newsletter signup response format incorrect")
                newsletter_success = False
        else:
            print(f"❌ Newsletter signup failed with status {response.status_code}")
            newsletter_success = False
            
    except Exception as e:
        print(f"❌ Newsletter signup error: {str(e)}")
        newsletter_success = False
    
    # Test validation - missing email
    print("\n--- Testing newsletter validation (missing email) ---")
    invalid_data = {}
    
    try:
        response = requests.post(f"{BASE_URL}/newsletter", json=invalid_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 400:
            print("✅ Newsletter validation working correctly")
            validation_success = True
        else:
            print(f"❌ Newsletter validation failed - expected 400, got {response.status_code}")
            validation_success = False
            
    except Exception as e:
        print(f"❌ Newsletter validation error: {str(e)}")
        validation_success = False
    
    return newsletter_success and validation_success

def test_get_leads():
    """Test GET /api/leads endpoint"""
    print("\n=== Testing GET /api/leads ===")
    try:
        response = requests.get(f"{BASE_URL}/leads", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get('success') and 'data' in data and isinstance(data['data'], list):
                leads = data['data']
                print(f"Number of leads returned: {len(leads)}")
                
                # Should have at least the lead we created earlier
                if len(leads) >= 1:
                    # Check lead structure
                    first_lead = leads[0]
                    required_fields = ['id', 'name', 'email', 'created_at']
                    if all(field in first_lead for field in required_fields):
                        print("✅ Get leads endpoint working correctly")
                        return True
                    else:
                        print("❌ Lead structure missing required fields")
                        return False
                else:
                    print("✅ Get leads endpoint working (no leads yet)")
                    return True
            else:
                print("❌ Get leads response format incorrect")
                return False
        else:
            print(f"❌ Get leads endpoint failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Get leads endpoint error: {str(e)}")
        return False

def main():
    """Run all backend tests"""
    print("🚀 Starting IITCG Backend API Tests")
    print(f"Base URL: {BASE_URL}")
    print("=" * 60)
    
    results = {}
    
    # Run all tests
    results['health'] = test_health_endpoint()
    results['create_lead'] = test_create_lead()
    results['contact_form'] = test_contact_form()
    results['get_blogs'] = test_get_blogs()
    results['newsletter'] = test_newsletter_signup()
    results['get_leads'] = test_get_leads()
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    
    passed = 0
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
        if result:
            passed += 1
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All backend tests passed!")
        return True
    else:
        print("⚠️  Some backend tests failed")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)