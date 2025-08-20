#!/usr/bin/env python3

import os
import re
import sys

def fix_team_management():
    file_path = '/app/frontend/src/admin/pages/TeamManagement.js'
    with open(file_path, 'r') as f:
        content = f.read()
    
    # Fix loadTeam function
    content = re.sub(
        r'const loadTeam = \(\) => \{\s*const teamData = getTeamMembers\(\);\s*setTeam\(teamData\);\s*\};',
        '''const loadTeam = async () => {
    try {
      const teamData = await getTeamMembers();
      setTeam(teamData);
    } catch (error) {
      console.error('Error loading team:', error);
      setError('Failed to load team');
      setTimeout(() => setError(''), 3000);
    }
  };''',
        content,
        flags=re.DOTALL
    )
    
    # Fix handleSave function
    content = re.sub(
        r'const handleSave = \(\) => \{.*?setTimeout\(\(\) => setSuccess\(\'\'\), 3000\);\s*\} catch.*?setTimeout\(\(\) => setError\(\'\'\), 3000\);\s*\}\s*\};',
        '''const handleSave = async () => {
    try {
      if (!formData.name.trim() || !formData.role.trim()) {
        setError('Name and role are required');
        return;
      }

      if (editingMember) {
        await updateTeamMember(editingMember, formData);
        setSuccess('Team member updated successfully');
      } else {
        await addTeamMember(formData);
        setSuccess('Team member added successfully');
      }

      await loadTeam();
      handleCancel();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Save error:', err);
      setError('Failed to save team member');
      setTimeout(() => setError(''), 3000);
    }
  };''',
        content,
        flags=re.DOTALL
    )
    
    # Fix handleDelete function
    content = re.sub(
        r'const handleDelete = \(id\) => \{.*?setTimeout\(\(\) => setError\(\'\'\), 3000\);\s*\}\s*\}\s*\};',
        '''const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this team member?')) {
      try {
        await deleteTeamMember(id);
        setSuccess('Team member deleted successfully');
        await loadTeam();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        console.error('Delete error:', err);
        setError('Failed to delete team member');
        setTimeout(() => setError(''), 3000);
      }
    }
  };''',
        content,
        flags=re.DOTALL
    )
    
    with open(file_path, 'w') as f:
        f.write(content)
    print("Fixed TeamManagement.js")

def fix_journey_management():
    file_path = '/app/frontend/src/admin/pages/JourneyManagement.js'
    with open(file_path, 'r') as f:
        content = f.read()
    
    # Fix loadJourney function
    content = re.sub(
        r'const loadJourney = \(\) => \{\s*const journeyData = getJourneyMilestones\(\);\s*setJourney\(journeyData\);\s*\};',
        '''const loadJourney = async () => {
    try {
      const journeyData = await getJourneyMilestones();
      setJourney(journeyData);
    } catch (error) {
      console.error('Error loading journey:', error);
      setError('Failed to load journey');
      setTimeout(() => setError(''), 3000);
    }
  };''',
        content,
        flags=re.DOTALL
    )
    
    # Fix handleSave function  
    content = re.sub(
        r'const handleSave = \(\) => \{.*?setTimeout\(\(\) => setSuccess\(\'\'\), 3000\);\s*\} catch.*?setTimeout\(\(\) => setError\(\'\'\), 3000\);\s*\}\s*\};',
        '''const handleSave = async () => {
    try {
      if (!formData.year.trim() || !formData.event.trim()) {
        setError('Year and event are required');
        return;
      }

      if (editingMilestone) {
        await updateJourneyMilestone(editingMilestone, formData);
        setSuccess('Milestone updated successfully');
      } else {
        await addJourneyMilestone(formData);
        setSuccess('Milestone added successfully');
      }

      await loadJourney();
      handleCancel();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Save error:', err);
      setError('Failed to save milestone');
      setTimeout(() => setError(''), 3000);
    }
  };''',
        content,
        flags=re.DOTALL
    )
    
    # Fix handleDelete function
    content = re.sub(
        r'const handleDelete = \(id\) => \{.*?setTimeout\(\(\) => setError\(\'\'\), 3000\);\s*\}\s*\}\s*\};',
        '''const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this milestone?')) {
      try {
        await deleteJourneyMilestone(id);
        setSuccess('Milestone deleted successfully');
        await loadJourney();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        console.error('Delete error:', err);
        setError('Failed to delete milestone');
        setTimeout(() => setError(''), 3000);
      }
    }
  };''',
        content,
        flags=re.DOTALL
    )
    
    with open(file_path, 'w') as f:
        f.write(content)
    print("Fixed JourneyManagement.js")

def fix_case_studies_management():
    file_path = '/app/frontend/src/admin/pages/CaseStudiesManagement.js'
    with open(file_path, 'r') as f:
        content = f.read()
    
    # Fix loadCaseStudies function
    content = re.sub(
        r'const loadCaseStudies = \(\) => \{\s*const caseStudiesData = getCaseStudies\(\);\s*setCaseStudies\(caseStudiesData\);\s*\};',
        '''const loadCaseStudies = async () => {
    try {
      const caseStudiesData = await getCaseStudies();
      setCaseStudies(caseStudiesData);
    } catch (error) {
      console.error('Error loading case studies:', error);
      setError('Failed to load case studies');
      setTimeout(() => setError(''), 3000);
    }
  };''',
        content,
        flags=re.DOTALL
    )
    
    # Fix handleSave function
    content = re.sub(
        r'const handleSave = \(\) => \{.*?setTimeout\(\(\) => setSuccess\(\'\'\), 3000\);\s*\} catch.*?setTimeout\(\(\) => setError\(\'\'\), 3000\);\s*\}\s*\};',
        '''const handleSave = async () => {
    try {
      if (!formData.title.trim() || !formData.industry.trim() || !formData.challenge.trim()) {
        setError('Title, industry, and challenge are required');
        return;
      }

      if (editingCaseStudy) {
        await updateCaseStudy(editingCaseStudy, formData);
        setSuccess('Case study updated successfully');
      } else {
        await addCaseStudy(formData);
        setSuccess('Case study added successfully');
      }

      await loadCaseStudies();
      handleCancel();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Save error:', err);
      setError('Failed to save case study');
      setTimeout(() => setError(''), 3000);
    }
  };''',
        content,
        flags=re.DOTALL
    )
    
    # Fix handleDelete function
    content = re.sub(
        r'const handleDelete = \(id\) => \{.*?setTimeout\(\(\) => setError\(\'\'\), 3000\);\s*\}\s*\}\s*\};',
        '''const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this case study?')) {
      try {
        await deleteCaseStudy(id);
        setSuccess('Case study deleted successfully');
        await loadCaseStudies();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        console.error('Delete error:', err);
        setError('Failed to delete case study');
        setTimeout(() => setError(''), 3000);
      }
    }
  };''',
        content,
        flags=re.DOTALL
    )
    
    with open(file_path, 'w') as f:
        f.write(content)
    print("Fixed CaseStudiesManagement.js")

if __name__ == "__main__":
    fix_team_management()
    fix_journey_management()
    fix_case_studies_management()
    print("All admin management pages fixed!")