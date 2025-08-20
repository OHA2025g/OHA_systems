#!/bin/bash

# Update all admin management pages to use apiContentManager

# Array of management pages to update
pages=(
    "ValuesManagement.js"
    "TeamManagement.js" 
    "JourneyManagement.js"
    "CaseStudiesManagement.js"
    "BlogManagement.js"
)

# Update each page to import from apiContentManager instead of contentManager
for page in "${pages[@]}"; do
    echo "Updating $page..."
    
    file_path="/app/frontend/src/admin/pages/$page"
    
    if [ -f "$file_path" ]; then
        # Replace the import statement
        sed -i "s|from '../../utils/contentManager'|from '../../utils/apiContentManager'|g" "$file_path"
        echo "Updated import in $page"
    else
        echo "File $file_path not found"
    fi
done

echo "Import updates completed!"