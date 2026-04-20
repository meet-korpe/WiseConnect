import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Users,
  Clock,
  CheckCircle,
  Plus,
  Edit,
  Eye,
  Pause,
  X,
} from 'lucide-react';

import { useNavigate } from "react-router-dom";
import FacultySidebar from './FacultySidebar';
import { useToast } from '../dashboards/ToastProvider';
import AnimatedBackground from '../logins/AnimatedBackground';

const initialFormData = {
  title: '',
  category: '',
  description: '',
  venue: '',
  status: '',
  locationType: '', // online, hybrid, onsite
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  organizer: '',
  audience: '', // students, alumni, faculty, public
  contactEmail: '',
  additionalInfo: '',
  alumni: [],
};

const EventOversight = () => {
  const { showToast = () => { } } = useToast() || {};
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [editingEventId, setEditingEventId] = useState(null);
  const [alumniList, setAlumniList] = useState([]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const combineDateAndTimeToISO = (dateStr, timeStr) => {
    if (!dateStr || !timeStr) return null;
    // Construct a Date object using the date and time parts in local time
    const [hours, minutes] = timeStr.split(':').map(Number);
    const date = new Date(dateStr);
    date.setHours(hours);
    date.setMinutes(minutes);
    date.setSeconds(0);
    date.setMilliseconds(0);
    return date.toISOString();
  };



  const fetchEvents = async () => {
    try {
      const response = await fetch('/faculty/get-events',
        { method: 'GET', credentials: 'include' }
      );
      if (!response.ok) throw new Error('Failed to load events');
      const data = await response.json();
      setEvents(Array.isArray(data.events) ? data.events : []);
    } catch (error) {
      showToast('Error fetching events: ' + error.message, 'error');
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const sessionRes = await fetch('/check-session', { method: 'GET', credentials: 'include' });
        const sessionData = await sessionRes.json();

        if (sessionData.sessionData?.isFaculty && sessionData.sessionData?.userType === 'faculty') {
          setIsAuthenticated(true);
          await fetchEvents();
          const res = await fetch('/faculty/get-all-alumni', { credentials: 'include' });
          const data = await res.json();
          setAlumniList(data.alumni || []);
        } else {
          navigate('/faculty-login');
        }
      } catch {
        navigate('/faculty-login');
      } finally {
        setLoading(false);
      }
    })();
  }, [navigate]);

  const resetForm = () => {
    setFormData(initialFormData);
    setEditingEventId(null);
    setShowCreateForm(false);
  };

  const handleEdit = (event) => {

    const extractDate = (isoDateTime) => {
      if (!isoDateTime) return '';
      return new Date(isoDateTime).toISOString().substr(0, 10); // YYYY-MM-DD
    };

    const extractTime = (isoDateTime) => {
      if (!isoDateTime) return '';
      const d = new Date(isoDateTime);
      const hours = d.getHours().toString().padStart(2, '0');
      const minutes = d.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`; // HH:mm
    };
    setFormData({
      title: event.title,
      category: event.category,
      description: event.description,
      status: event.status,
      venue: event.venue,
      locationType: event.locationType,
      startDate: extractDate(event.startDate),
      startTime: extractTime(event.startDate),
      endDate: extractDate(event.endDate),
      endTime: extractTime(event.endDate),
      organizer: event.organizer,
      audience: event.audience || '',
      contactEmail: event.contactEmail || '',
      additionalInfo: event.additionalInfo || '',
      alumni: Array.isArray(event.alumni) ? event.alumni.map(a => a._id ? a._id.toString() : a.toString()) : []
    });
    setEditingEventId(event._id);
    setShowCreateForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;

    try {
      const res = await fetch(`/faculty/delete-event/${id}`, { method: 'DELETE', credentials: 'include' });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to delete event');
      }
      showToast('Event deleted successfully', 'success');
      fetchEvents();
    } catch (error) {
      showToast(error.message || 'Failed to delete event', 'error');
    }
  };

  const handleSubmitCreate = async () => {
    setIsSubmitting(true);
    try {
      const requiredFields = ['title', 'category', 'locationType', 'startDate', 'startTime', 'organizer', 'alumni'];
      const missing = requiredFields.filter(f => {
        if (f === 'alumni') {
          return !formData.alumni || formData.alumni.length === 0;
        }
        return !formData[f];
      });
      if (missing.length > 0) {
        showToast('Please fill in all required fields', 'error');
        setIsSubmitting(false);
        return;
      }

      const startDateTimeISO = combineDateAndTimeToISO(formData.startDate, formData.startTime);
      const endDateTimeISO = combineDateAndTimeToISO(formData.endDate, formData.endTime);

      const payload = {
        ...formData,
        startDate: startDateTimeISO,
        endDate: endDateTimeISO,
      };



      let url = '/faculty/post-events';
      let method = 'POST';

      if (editingEventId) {
        url = `/faculty/update-event/${editingEventId}`;
        method = 'PUT';
      }

      const res = await fetch(url, {
        method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to save event');
      }

      showToast(editingEventId ? 'Event updated successfully!' : 'Event created successfully!', 'success');

      resetForm();
      fetchEvents();

    } catch (error) {
      showToast(error.message || 'Failed to save event. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading events...</div>;
  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <FacultySidebar />
      <AnimatedBackground userType="faculty" />

      <main className="p-8 flex-1">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Event Oversight</h1>
          <p className="text-gray-600 text-lg">
            Manage, create, and oversee all university events. Approve alumni requests and coordinate student activities.
          </p>
        </header>

        <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Event Management</h2>
            {!showCreateForm && (
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center transition-colors"
                onClick={() => { resetForm(); setShowCreateForm(true); }}
              >
                <Plus className="w-5 h-5 mr-2" /> Create New Event
              </button>
            )}
          </div>

          {!showCreateForm ? (
            <>
              {events.length === 0 ? (
                <p className="text-gray-600">No events found.</p>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {events.map(event => (
                    <article key={event._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-1 text-xs font-medium text-white rounded bg-blue-500">{event.category}</span>
                            <span className="px-2 py-1 text-xs font-medium rounded bg-green-100 text-green-800">{event.status}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{event.title}</h3>
                          <p className="text-sm text-gray-600">{new Date(event.startDate).toLocaleDateString()} · {event.startTime} - {event.endTime || 'N/A'}</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-2"><strong>Location:</strong> {event.venue || 'TBD'}</p>
                        <p className="text-sm text-gray-600 mb-3"><strong>Organizer:</strong> {event.organizer}</p>
                        <p className="text-sm text-gray-700 leading-relaxed">{event.description}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleEdit(event)}
                          className="px-3 py-2 rounded-lg font-medium text-sm flex items-center justify-center transition-colors bg-blue-600 text-white hover:bg-blue-700"
                        >
                          <Edit className="w-4 h-4 mr-1" /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(event._id)}
                          className="px-3 py-2 rounded-lg font-medium text-sm flex items-center justify-center transition-colors bg-red-600 text-white hover:bg-red-700"
                        >
                          <X className="w-4 h-4 mr-1" /> Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          ) : (
            <form className="max-w-4xl space-y-6" onSubmit={e => { e.preventDefault(); handleSubmitCreate(); }}>
              {/* Basic Information */}
              <section className="rounded-lg border border-gray-200 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={e => handleInputChange('title', e.target.value)}
                      placeholder="Event title"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                    <select
                      value={formData.category}
                      onChange={e => handleInputChange('category', e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select category</option>
                      <option value="Career">Career</option>
                      <option value="Workshop">Workshop</option>
                      <option value="Academic">Academic</option>
                      <option value="Social">Social</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Organizer *</label>
                    <input
                      type="text"
                      value={formData.organizer}
                      onChange={e => handleInputChange('organizer', e.target.value)}
                      placeholder="Organizer name"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Audience</label>
                    <select
                      value={formData.audience}
                      onChange={e => handleInputChange('audience', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select audience</option>
                      <option value="Students">Students</option>
                      <option value="Alumni">Alumni</option>
                      <option value="Faculty">Faculty</option>
                      <option value="Public">Public</option>
                    </select>
                  </div>
                </div>
              </section>
              <section className="rounded-lg border border-gray-200 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Alumni</h4>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Alumni *</label>
                <select
                  multiple
                  value={formData.alumni}
                  onChange={e => {
                    // Convert selected options to array of selected values
                    const selectedOptions = Array.from(e.target.selectedOptions).map(option => option.value);
                    handleInputChange('alumni', selectedOptions);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {alumniList.map(alumni => (
                    <option key={alumni._id} value={alumni._id}>{alumni.firstName} {alumni.lastName}</option>
                  ))}

                </select>
              </section>


              {/* Schedule */}
              <section className="rounded-lg border border-gray-200 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Schedule</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date *</label>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={e => handleInputChange('startDate', e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Time *</label>
                    <input
                      type="time"
                      value={formData.startTime}
                      onChange={e => handleInputChange('startTime', e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={e => handleInputChange('endDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                    <input
                      type="time"
                      value={formData.endTime}
                      onChange={e => handleInputChange('endTime', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </section>

              {/* Location */}
              <section className="rounded-lg border border-gray-200 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Location</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location Type *</label>
                    <select
                      value={formData.locationType}
                      onChange={e => handleInputChange('locationType', e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select location type</option>
                      <option value="onsite">On-site</option>
                      <option value="hybrid">Hybrid</option>
                      <option value="online">Online</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Venue</label>
                    <input
                      type="text"
                      value={formData.venue}
                      onChange={e => handleInputChange('venue', e.target.value)}
                      placeholder="e.g., Main Campus Auditorium"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </section>

              {/* Description */}
              <section className="rounded-lg border border-gray-200 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Event Details</h4>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                    <textarea
                      value={formData.description}
                      onChange={e => handleInputChange('description', e.target.value)}
                      placeholder="Enter event description"
                      rows={4}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Additional Information</label>
                    <textarea
                      value={formData.additionalInfo}
                      onChange={e => handleInputChange('additionalInfo', e.target.value)}
                      placeholder="Agenda, speakers, resources, logistics, etc."
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </section>

              {/* Registration */}
              <section className="rounded-lg border border-gray-200 p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Registration</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                    <select
                      value={formData.status || 'Pending'}
                      onChange={e => handleInputChange('status', e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Upcoming">Upcoming</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                      <option value="Postponed">Postponed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
                    <input
                      type="email"
                      value={formData.contactEmail}
                      onChange={e => handleInputChange('contactEmail', e.target.value)}
                      placeholder="events@university.edu"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </section>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  {isSubmitting ? (editingEventId ? 'Updating...' : 'Creating...') : (editingEventId ? 'Update Event' : 'Create Event')}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
};

export default EventOversight;
