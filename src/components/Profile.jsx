import { useState, useEffect } from 'react';
import { Camera } from 'lucide-react';
import './STYLES/Profile.css'
import pic from '../assets/venky2.jpg'

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    personalInfo: {
      firstName: '',
      imageUrl:'',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      address: '',
      city: '',
      state: '',
      pincode: ''
    },
    academicInfo: {
      rollNumber: '',
      department: '',
      year: '',
      cgpa: '',
      semester: '',
      batch: ''
    },
    additionalInfo: {
      skills: '',
      linkedin: '',
      github: ''
    }
  });

  // Load data from memory storage on component mount
  useEffect(() => {

    let data=localStorage.getItem('student')
    const savedData = {
       personalInfo: {
            firstName: 'sai ',
            lastName: 'vamshi',
            imageUrl:pic,
            email: 'saivamshi063@gmail.com',
            phone: '+91 8639881147',
            dateOfBirth: '2007-03-1',
            address: 'narashima basti,sai baba nagar,ida jeedimetla,hyderabad',
            city: 'hyderabad',
            state: 'Telangana',
            pincode: '500055'
        },
        academicInfo: {
            rollNumber: '2411CS020493',
            department: 'Computer Science & Engineering',
            year: '2th Year',
            cgpa: '7.8',
            semester: '3rd Semester',
            batch: '2024-2028'
        },
        additionalInfo: {
            skills: 'React, Node.js, Python, Java, MongoDB, AWS',
            linkedin: 'https://linkedin.com/in/venkateshganisetti',
            github: 'https://github.com/venkateshganisetti'
        }

    };
    data ? setProfileData(JSON.parse(data)):setProfileData(savedData);
  }, []);

  const handleInputChange = (section, field, value) => {
    setProfileData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    localStorage.setItem('student',JSON.stringify(profileData))
  };

  const handleCancel = () => {
    setIsEditing(false);
  };


  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
        setProfileData(prev => ({
            ...prev,
            personalInfo: {
            ...prev.personalInfo,
            imageUrl: reader.result,
            }
        }));
        };
        reader.readAsDataURL(file);
    }
};




  return (
    <div className="profile-page">
      {/* Header Section */}
        <div className="profile-header">
            <div className="header-background"></div>
            <div className="profile-header-content">
                <div className="profile-avatar-section">
                <div className="profile-avatar">
                    <img
                    src={profileData.personalInfo.imageUrl || '/default-profile.png'}
                    alt="Profile"
                    />
                    <button
                    className="avatar-edit-btn"
                    onClick={() => document.getElementById('avatarUpload').click()}
                    >
                    <Camera size={16} />
                    </button>
                    <input
                    type="file"
                    id="avatarUpload"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleImageUpload}
                    />
                </div>
                <div className="profile-basic-info">
                    <h1 className="profile-name">
                    {profileData.personalInfo.firstName} {profileData.personalInfo.lastName}
                    </h1>
                    <p className="profile-title">{profileData.academicInfo.department}</p>
                    <p className="profile-subtitle">
                    {profileData.academicInfo.year} • Roll No: {profileData.academicInfo.rollNumber}
                    </p>
                </div>
                </div>

                <div className="profile-actions">
                {!isEditing ? (
                    <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
                    Edit Profile
                    </button>
                ) : (
                    <div className="edit-actions">
                    <button className="save-btn" onClick={handleSave}>
                        Save Changes
                    </button>
                    <button className="cancel-btn" onClick={handleCancel}>
                        Cancel
                    </button>
                    </div>
                )}
                </div>
            </div>
        </div>


      {/* Main Content */}
      <div className="profile-content">
        <div className="profile-sections">
          
          {/* Personal Information */}
          <div className="profile-section">
            <div className="section-header">
              <h2>Personal Information</h2>
            </div>
            <div className="section-content">
              <div className="form-grid">
                <div className="form-group">
                  <label>First Name</label>
                    <input
                      type="text"
                      value={profileData.personalInfo.firstName}
                      onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}
                    />
                  
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                    <input
                      type="text"
                      value={profileData.personalInfo.lastName}
                      onChange={(e) => handleInputChange('personalInfo', 'lastName', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />
                 
                </div>
                <div className="form-group">
                  <label>Email Address</label>

                    <input
                      type="email"
                      value={profileData.personalInfo.email}
                      onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />
              
                </div>
                <div className="form-group">
                  <label>Phone Number</label>

                    <input
                      type="tel"
                      value={profileData.personalInfo.phone}
                      onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />

                </div>
                <div className="form-group">
                  <label>Date of Birth</label>

                    <input
                      type="date"
                      value={profileData.personalInfo.dateOfBirth}
                      onChange={(e) => handleInputChange('personalInfo', 'dateOfBirth', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />
                 
                </div>
                <div className="form-group full-width">
                  <label>Address</label>

                    <input
                      type="text"
                      value={profileData.personalInfo.address}
                      onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />

                </div>
                <div className="form-group">
                  <label>City</label>

                    <input
                      type="text"
                      value={profileData.personalInfo.city}
                      onChange={(e) => handleInputChange('personalInfo', 'city', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />

                </div>
                <div className="form-group">
                  <label>State</label>

                    <input
                      type="text"
                      value={profileData.personalInfo.state}
                      onChange={(e) => handleInputChange('personalInfo', 'state', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />

                </div>
                <div className="form-group">
                  <label>PIN Code</label>

                    <input
                      type="text"
                      value={profileData.personalInfo.pincode}
                      onChange={(e) => handleInputChange('personalInfo', 'pincode', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />

                </div>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="profile-section">
            <div className="section-header">
              <h2>Academic Information</h2>
            </div>
            <div className="section-content">
              <div className="form-grid">
                <div className="form-group">
                  <label>Roll Number</label>

                    <input
                      type="text"
                      value={profileData.academicInfo.rollNumber}
                      onChange={(e) => handleInputChange('academicInfo', 'rollNumber', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />

                </div>
                <div className="form-group">
                  <label>Department</label>

                    <input
                      type="text"
                      value={profileData.academicInfo.department}
                      onChange={(e) => handleInputChange('academicInfo', 'department', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />

                </div>
                <div className="form-group">
                  <label>Current Year</label>

                    <select
                      value={profileData.academicInfo.year}
                      onChange={(e) => handleInputChange('academicInfo', 'year', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                </div>
                <div className="form-group">
                  <label>CGPA</label>

                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max="10"
                      value={profileData.academicInfo.cgpa}
                      onChange={(e) => handleInputChange('academicInfo', 'cgpa', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />

                </div>
                <div className="form-group">
                  <label>Current Semester</label>

                    <input
                      type="text"
                      value={profileData.academicInfo.semester}
                      onChange={(e) => handleInputChange('academicInfo', 'semester', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />

                </div>
                <div className="form-group">
                  <label>Batch</label>

                    <input
                      type="text"
                      value={profileData.academicInfo.batch}
                      onChange={(e) => handleInputChange('academicInfo', 'batch', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}

                    />

                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="profile-section">
            <div className="section-header">
              <h2>Additional Information</h2>
            </div>
            <div className="section-content">
              <div className="form-grid">
                <div className="form-group full-width">
                  <label>Skills</label>
                    { isEditing ?(
                    <textarea
                      value={profileData.additionalInfo.skills}
                      onChange={(e) => handleInputChange('additionalInfo', 'skills', e.target.value)}
                      className="form-textarea"
                      rows="3"
                      placeholder="e.g., React, Node.js, Python, Java"
                    />
                  ) : (
                    <div className="form-display skills-display">
                      {profileData.additionalInfo.skills.split(',').map((skill, idx) => (
                        <span key={idx} className="skill-tag">{skill.trim()}</span>
                      ))}
                    </div>
                  )}
                </div>


                <div className="form-group">
                  <label>LinkedIn Profile</label>

                    <input
                      type="url"
                      value={profileData.additionalInfo.linkedin}
                      onChange={(e) => handleInputChange('additionalInfo', 'linkedin', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}
                    />
                  
                </div>
                <div className="form-group">
                  <label>GitHub Profile</label>

                    <input
                      type="url"
                      value={profileData.additionalInfo.github}
                      onChange={(e) => handleInputChange('additionalInfo', 'github', e.target.value)}
                      className="form-input"
                      readOnly={!isEditing}
                    />
                 
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;