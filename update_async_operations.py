#!/usr/bin/env python3

import os
import re

# Mapping of management pages to their corresponding function names
page_mappings = {
    'ValuesManagement.js': {
        'load_func': 'loadValues',
        'get_func': 'getValues',
        'add_func': 'addValue',
        'update_func': 'updateValue',
        'delete_func': 'deleteValue',
        'state_var': 'values',
        'entity': 'value'
    },
    'TeamManagement.js': {
        'load_func': 'loadTeam',
        'get_func': 'getTeamMembers',
        'add_func': 'addTeamMember',
        'update_func': 'updateTeamMember',
        'delete_func': 'deleteTeamMember',
        'state_var': 'team',
        'entity': 'team member'
    },
    'JourneyManagement.js': {
        'load_func': 'loadJourney',
        'get_func': 'getJourneyMilestones',
        'add_func': 'addJourneyMilestone',
        'update_func': 'updateJourneyMilestone',
        'delete_func': 'deleteJourneyMilestone',
        'state_var': 'journey',
        'entity': 'milestone'
    },
    'CaseStudiesManagement.js': {
        'load_func': 'loadCaseStudies',
        'get_func': 'getCaseStudies',
        'add_func': 'addCaseStudy',
        'update_func': 'updateCaseStudy',
        'delete_func': 'deleteCaseStudy',
        'state_var': 'caseStudies',
        'entity': 'case study'
    },
    'BlogManagement.js': {
        'load_func': 'loadBlogPosts',
        'get_func': 'getBlogPosts',
        'add_func': 'addBlogPost',
        'update_func': 'updateBlogPost',
        'delete_func': 'deleteBlogPost',
        'state_var': 'blogPosts',
        'entity': 'blog post'
    }
}

def update_admin_page(file_path, mapping):
    """Update a single admin page with async operations"""
    
    with open(file_path, 'r') as f:
        content = f.read()
    
    # Update load function
    load_pattern = f'const {mapping["load_func"]} = \\(\\) => {{\\s*const \\w+ = {mapping["get_func"]}\\(\\);\\s*set\\w+\\(\\w+\\);\\s*}};'
    load_replacement = f'''const {mapping["load_func"]} = async () => {{
    try {{
      const {mapping["state_var"]}Data = await {mapping["get_func"]}();
      set{mapping["state_var"].capitalize()}({mapping["state_var"]}Data);
    }} catch (error) {{
      console.error('Error loading {mapping["state_var"]}:', error);
      setError('Failed to load {mapping["state_var"]}');
      setTimeout(() => setError(''), 3000);
    }}
  }};'''
    
    content = re.sub(load_pattern, load_replacement, content, flags=re.DOTALL)
    
    # Update save function (more complex pattern)
    save_pattern = r'const handleSave = \(\) => \{[^}]*try \{[^}]*if \([^}]*\) \{[^}]*return;[^}]*\}[^}]*if \(editing\w+\) \{[^}]*const result = update\w+\([^}]*\);[^}]*if \(result\) \{[^}]*setSuccess\([^}]*\);[^}]*\} else \{[^}]*setError\([^}]*\);[^}]*\}[^}]*\} else \{[^}]*const result = add\w+\([^}]*\);[^}]*if \(result\) \{[^}]*setSuccess\([^}]*\);[^}]*\} else \{[^}]*setError\([^}]*\);[^}]*\}[^}]*\}[^}]*load\w+\(\);[^}]*handleCancel\(\);[^}]*setTimeout\([^}]*\);[^}]*\} catch[^}]*\{[^}]*console\.error[^}]*;[^}]*setError[^}]*;[^}]*setTimeout[^}]*;[^}]*\}[^}]*\};'
    
    # Let's use a simpler approach - find and replace the handleSave function manually
    if 'const handleSave = () => {' in content:
        # Find the start and end of the handleSave function
        start_idx = content.find('const handleSave = () => {')
        if start_idx != -1:
            # Find the matching closing brace
            brace_count = 0
            idx = start_idx + len('const handleSave = () => {')
            for i, char in enumerate(content[idx:], idx):
                if char == '{':
                    brace_count += 1
                elif char == '}':
                    if brace_count == 0:
                        end_idx = i + 1
                        break
                    brace_count -= 1
            
            if 'end_idx' in locals():
                # Extract the function body to analyze
                func_content = content[start_idx:end_idx]
                
                # Create the async version
                async_save = f'''const handleSave = async () => {{
    try {{
      if (!formData.title.trim() || !formData.description.trim()) {{
        setError('Title and description are required');
        return;
      }}

      if (editing{mapping["entity"].replace(" ", "").capitalize()}) {{
        await {mapping["update_func"]}(editing{mapping["entity"].replace(" ", "").capitalize()}, formData);
        setSuccess('{mapping["entity"].capitalize()} updated successfully');
      }} else {{
        await {mapping["add_func"]}(formData);
        setSuccess('{mapping["entity"].capitalize()} added successfully');
      }}

      await {mapping["load_func"]}();
      handleCancel();
      setTimeout(() => setSuccess(''), 3000);
    }} catch (err) {{
      console.error('Save error:', err);
      setError('Failed to save {mapping["entity"]}');
      setTimeout(() => setError(''), 3000);
    }}
  }};'''
                
                content = content[:start_idx] + async_save + content[end_idx:]
    
    # Update delete function
    if 'const handleDelete = (' in content:
        start_idx = content.find('const handleDelete = (')
        if start_idx != -1:
            # Find the matching closing brace
            brace_count = 0
            idx = content.find('{', start_idx)
            for i, char in enumerate(content[idx:], idx):
                if char == '{':
                    brace_count += 1
                elif char == '}':
                    brace_count -= 1
                    if brace_count == 0:
                        end_idx = i + 1
                        break
            
            if 'end_idx' in locals():
                async_delete = f'''const handleDelete = async (id) => {{
    if (window.confirm('Are you sure you want to delete this {mapping["entity"]}?')) {{
      try {{
        await {mapping["delete_func"]}(id);
        setSuccess('{mapping["entity"].capitalize()} deleted successfully');
        await {mapping["load_func"]}();
        setTimeout(() => setSuccess(''), 3000);
      }} catch (err) {{
        console.error('Delete error:', err);
        setError('Failed to delete {mapping["entity"]}');
        setTimeout(() => setError(''), 3000);
      }}
    }}
  }};'''
                
                content = content[:start_idx] + async_delete + content[end_idx:]
    
    # Write the updated content back
    with open(file_path, 'w') as f:
        f.write(content)
    
    print(f"Updated {os.path.basename(file_path)} with async operations")

def main():
    admin_pages_dir = '/app/frontend/src/admin/pages'
    
    for page_file, mapping in page_mappings.items():
        file_path = os.path.join(admin_pages_dir, page_file)
        if os.path.exists(file_path):
            try:
                update_admin_page(file_path, mapping)
            except Exception as e:
                print(f"Error updating {page_file}: {e}")
        else:
            print(f"File {file_path} not found")
    
    print("Async operations update completed!")

if __name__ == "__main__":
    main()