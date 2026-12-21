
import React, { useEffect, useState } from 'react'
import Adminsidebar from '../components/Adminsidebar'
import Adminheader from '../components/Adminheader'
import { FaPen } from 'react-icons/fa6'
import { toast, ToastContainer } from 'react-toastify'
import { updateAdminSettingsAPI } from '../../services/allAPI'
import axiosInstance from '../../Api/axiosinstance'

function Adminsettings() {

  const [adminDetails, setAdminDetails] = useState({
    username: '',
    password: '',
    cpassword: '',
    profilePic: '',
    id: ''
  })

  const [existingPicture, setExistingPicture] = useState('')
  const [preview, setPreview] = useState('')

  // Get admin details from sessionStorage
  useEffect(() => {

    const admin = JSON.parse(sessionStorage.getItem('user'))

    if (admin) {
      setAdminDetails({
        username: admin.username || '',
        password: '',
        cpassword: '',
        profilePic: '',
        id: admin._id
      })

      setExistingPicture(admin.profilePic || '')
    }

  }, [])

  // Image upload
  const handleFileUpload = (e) => {

    const imgFile = e.target.files[0]

    if (imgFile) {

      if (imgFile.type.startsWith('image/')) {

        setAdminDetails(prev => ({
          ...prev,
          profilePic: imgFile
        }))

        setPreview(URL.createObjectURL(imgFile))

      } else {
        toast.warning('Please select an image file')
        e.target.value = ''
      }
    }
  }

  // Reset
  const handleReset = () => {

    const admin = JSON.parse(sessionStorage.getItem('user'))

    if (admin) {

      setAdminDetails({
        username: admin.username || '',
        password: '',
        cpassword: '',
        profilePic: '',
        id: admin._id
      })

      setExistingPicture(admin.profilePic || '')
      setPreview('')
    }
  }

  // Update admin
  const handleUpdate = async () => {

    const { id, username, password, cpassword, profilePic } = adminDetails

    if (!username) {
      toast.info('Please enter username')
    }
    else if (password && password !== cpassword) {
      toast.warning('Password and Confirm Password must be same')
    }
    else {

      const reqBody = new FormData()

      reqBody.append('username', username)

      if (password) {
        reqBody.append('password', password)
      }

      if (profilePic) {
        reqBody.append('profilePic', profilePic)
      }

      try {

        const result = await updateAdminSettingsAPI(id, reqBody)

        if (result.status === 200) {

          toast.success('Admin Profile Updated Successfully')

          // Update sessionStorage
          const currentAdmin = JSON.parse(sessionStorage.getItem('user'))

          const updatedAdmin = {
            ...currentAdmin,
            ...result.data
          }

          sessionStorage.setItem('user', JSON.stringify(updatedAdmin))

          setExistingPicture(result.data.profilePic || existingPicture)

          setAdminDetails(prev => ({
            ...prev,
            password: '',
            cpassword: '',
            profilePic: ''
          }))

          setPreview('')
        }

      } catch (error) {

        console.log(error)
        toast.error('Profile Update Failed')

      }
    }
  }

  // Profile picture URL
  const getProfilePicture = () => {

    if (preview) {
      return preview
    }

    if (!existingPicture) {
      return 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png'
    }

    if (existingPicture.startsWith('http')) {
      return existingPicture
    }

    return `${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`
  }

  return (
    <div>

      <ToastContainer position="top-center" />

      <Adminheader />

      <div className='md:grid grid-cols-5 gap-2'>

        <div className='col-span-1'>
          <Adminsidebar />
        </div>

        <div className='col-span-4 p-10'>

          <h1 className='text-3xl font-bold text-center mb-10'>
            Settings
          </h1>

          <div className='md:grid grid-cols-2 items-center'>

            {/* Text part */}
            <div>

              <h2 className='text-xl mb-5 font-bold'>Welcome,Admin 👋</h2>

              <p className='text-justify'>
                This is your personal administration space where you can manage
                your account details, system preference and platform roles with
                ease. From here, you can update essential information such as
                your username, password, contact details, and notification
                preferences.
              </p>

              <h4 className='text-lg my-5 font-medium'>
                🔧 What You can Manage in this Section:
              </h4>

              <ul>
                <li>✏️ Update Personal details</li>
                <li>🔒 Change or reset your password</li>
                <li>🔊 Configure notifications and alert preferences</li>
                <li>👥 Manage Permissions based on assigned access levels</li>
                <li>🧩 Customize dashboard visibility and layout</li>
              </ul>

              <p>
                Your profile settings help ensure your administrative tools
                work the way you need them to — securely, efficiently, and
                with complete control. 🚀📚
              </p>

            </div>

            {/* Edit form */}
            <div className="flex justify-center items-center flex-col m-10 bg-blue-100 p-5 rounded">

              {/* Profile picture */}
              <label htmlFor="userProfile">

                <input
                  onChange={handleFileUpload}
                  type="file"
                  id='userProfile'
                  accept="image/*"
                  hidden
                />

                <img
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }}
                  className='border border-gray-300'
                  src={getProfilePicture()}
                  alt="admin"
                />

                <button
                  type="button"
                  className="bg-black text-white px-3 py-2 rounded"
                  style={{
                    marginLeft: '50px',
                    marginTop: '-15px'
                  }}
                >
                  <FaPen />
                </button>

              </label>

              <div className="mt-5 text-yellow-500 text-sm">
                *Only accept image file
              </div>

              {/* Username */}
              <div className="mt-10 mb-3 w-full px-5">

                <input
                  value={adminDetails.username}
                  onChange={e => setAdminDetails({
                    ...adminDetails,
                    username: e.target.value
                  })}
                  type="text"
                  placeholder='Username'
                  className='w-full border border-gray-300 rounded p-2'
                />

              </div>

              {/* New Password */}
              <div className="mb-3 w-full px-5">

                <input
                  value={adminDetails.password}
                  onChange={e => setAdminDetails({
                    ...adminDetails,
                    password: e.target.value
                  })}
                  type="password"
                  placeholder='New Password'
                  className='w-full border border-gray-300 rounded p-2'
                />

              </div>

              {/* Confirm Password */}
              <div className="mb-3 w-full px-5">

                <input
                  value={adminDetails.cpassword}
                  onChange={e => setAdminDetails({
                    ...adminDetails,
                    cpassword: e.target.value
                  })}
                  type="password"
                  placeholder='Confirm Password'
                  className='w-full border border-gray-300 rounded p-2'
                />

              </div>

              {adminDetails.password &&
                adminDetails.cpassword &&
                adminDetails.password !== adminDetails.cpassword &&

                <div className="mb-3 text-yellow-500 text-sm">
                  *Password and confirm password must be same
                </div>
              }

              {/* Reset and Update */}
              <div className="flex justify-end w-full px-5 mt-5">

                <button
                  onClick={handleReset}
                  className="bg-yellow-600 text-white py-2 px-3 rounded"
                >
                  RESET
                </button>

                <button
                  onClick={handleUpdate}
                  className="bg-green-600 text-white py-2 px-3 rounded ms-5"
                >
                  UPDATE
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Adminsettings
