// Temporary file for journey management fixes

// loadMilestones function replacement
const loadMilestones = async () => {
  try {
    const journeyData = await getJourneyMilestones();
    // Sort by year (descending)
    const sortedData = journeyData.sort((a, b) => parseInt(b.year) - parseInt(a.year));
    setMilestones(sortedData);
  } catch (error) {
    console.error('Error loading milestones:', error);
    setError('Failed to load milestones');
    setTimeout(() => setError(''), 3000);
  }
};

// handleSave function replacement  
const handleSave = async () => {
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

    await loadMilestones();
    handleCancel();
    setTimeout(() => setSuccess(''), 3000);
  } catch (err) {
    console.error('Save error:', err);
    setError('Failed to save milestone');
    setTimeout(() => setError(''), 3000);
  }
};

// handleDelete function replacement
const handleDelete = async (id) => {
  if (window.confirm('Are you sure you want to delete this milestone?')) {
    try {
      await deleteJourneyMilestone(id);
      setSuccess('Milestone deleted successfully');
      await loadMilestones();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Delete error:', err);
      setError('Failed to delete milestone');
      setTimeout(() => setError(''), 3000);
    }
  }
};