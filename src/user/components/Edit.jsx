
import React, { useEffect, useState } from 'react'
import { FaPen } from 'react-icons/fa'
import { FaX } from 'react-icons/fa6'
import { toast, ToastContainer } from 'react-toastify'
import { updateUserAPI } from '../../services/allAPI'
import axiosInstance from '../../Api/axiosinstance'

function Edit() {

  const [offCanvas, setOffCanvas] = useState(false)

  const [userDetails, setUserDetails] = useState({
    username: "",
    password: "",
    cpassword: "",
    profilePic: "",
    role: "",
    bio: "",
    id: ""
  })

  const [preview, setPreview] = useState("")
  const [existingPicture, setExistingPicture] = useState("")
  const [imgFileType, setImgFileType] = useState(false)
  const [passWordMatch, setPassWordMatch] = useState(true)

  // Get user details from sessionStorage
  useEffect(() => {

    const user = JSON.parse(sessionStorage.getItem("user"))

    if (user) {
      setUserDetails({
        username: user.username || "",
        password: "",
        cpassword: "",
        profilePic: "",
        role: user.role || "",
        bio: user.bio || "",
        id: user._id
      })

      setExistingPicture(user.profilePic || "")
    }

  }, [])

  // Image upload
  const handleFileUpload = (e) => {

    const imgFile = e.target.files[0]

    if (imgFile) {

      if (imgFile.type.startsWith('image/')) {

        setUserDetails(prev => ({
          ...prev,
          profilePic: imgFile
        }))

        const url = URL.createObjectURL(imgFile)

        setPreview(url)
        setImgFileType(true)

      } else {

        setImgFileType(false)
        toast.warning("Please select an image file")

      }
    }
  }

  // Password matching
  const checkPasswordMathch = (data) => {

    setUserDetails(prev => ({
      ...prev,
      cpassword: data
    }))

    setPassWordMatch(userDetails.password === data)

  }

  // Reset
  const handleReset = () => {

    const user = JSON.parse(sessionStorage.getItem("user"))

    if (user) {

      setUserDetails({
        username: user.username || "",
        password: "",
        cpassword: "",
        profilePic: "",
        role: user.role || "",
        bio: user.bio || "",
        id: user._id
      })

      setExistingPicture(user.profilePic || "")
      setPreview("")
      setImgFileType(false)
      setPassWordMatch(true)
    }
  }

  // Update user
  const handleUpdateUser = async () => {

    const {
      id,
      username,
      password,
      cpassword,
      profilePic,
      bio
    } = userDetails

    if (!username || !bio) {

      toast.info("Please fill the required details")

    } else if (password && password !== cpassword) {

      setPassWordMatch(false)
      toast.warning("Password and Confirm Password must be same")

    } else {

      const reqBody = new FormData()

      reqBody.append("username", username)
      reqBody.append("bio", bio)

      if (password) {
        reqBody.append("password", password)
      }

      if (profilePic) {
        reqBody.append("profilePic", profilePic)
      }

      try {

        const result = await updateUserAPI(id, reqBody)

        console.log(result)

        if (result.status === 200) {

          toast.success("Profile Updated Successfully")

          // Update sessionStorage if the backend returns updated user details
          const currentUser = JSON.parse(sessionStorage.getItem("user"))

          if (currentUser) {

            const updatedUser = {
              ...currentUser,
              username,
              bio
            }

            if (result.data?.user) {
              Object.assign(updatedUser, result.data.user)
            }

            sessionStorage.setItem("user", JSON.stringify(updatedUser))
          }

          setOffCanvas(false)

        }

      } catch (error) {

        console.log(error)
        toast.error("Profile Update Failed")

      }
    }
  }

  // Profile picture URL
  const getProfilePicture = () => {

    if (preview) {
      return preview
    }

    if (!existingPicture) {
      return "https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
    }

    if (existingPicture.startsWith("https://")) {
      return existingPicture
    }

    return `${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`

  }

  return (
    <div>

      <ToastContainer position="top-center" />

      <button
        onClick={() => setOffCanvas(true)}
        className='bg-black text-white p-2 flex items-center rounded border hover:bg-white hover:text-black'
      >
        <FaPen className='me-2' />Edit
      </button>

      {offCanvas &&

        <div>

          {/* Background */}
          <div className='fixed inset-0 bg-gray-500/75 w-full h-full z-40'></div>

          {/* Offcanvas */}
          <div className='bg-white h-full w-90 z-50 fixed top-0 left-0 overflow-y-auto'>

            {/* Header */}
            <div className='bg-black text-white px-3 py-4 flex justify-between text-2xl'>

              <h1>Update User Profile</h1>

              <FaX
                className='cursor-pointer'
                onClick={() => setOffCanvas(false)}
              />

            </div>

            {/* Body */}
            <div className='flex justify-center items-center flex-col my-5'>

              {/* Profile Picture */}
              <label htmlFor="userProfile" className='cursor-pointer'>

                <input
                  onChange={handleFileUpload}
                  type="file"
                  id='userProfile'
                  accept="image/*"
                  hidden
                />

                <img
                  src={getProfilePicture()}
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }}
                  className='border border-gray-300'
                  alt="user"
                />

                <button
                  type="button"
                  className='bg-black text-white px-3 py-2 rounded fixed'
                  style={{
                    marginLeft: '50px',
                    marginTop: '-15px'
                  }}
                >
                  <FaPen />
                </button>

              </label>

              {!preview &&
                <div className='mt-5 text-yellow-500 text-sm'>
                  *Only Accept Image File
                </div>
              }

              {/* Username */}
              <div className='mt-10 mb-3 w-full px-5'>

                <input
                  value={userDetails.username}
                  onChange={e =>
                    setUserDetails({
                      ...userDetails,
                      username: e.target.value
                    })
                  }
                  type="text"
                  placeholder='Username'
                  className='w-full border border-gray-300 rounded p-2'
                />

              </div>

              {/* New Password */}
              <div className='mb-3 w-full px-5'>

                <input
                  value={userDetails.password}
                  onChange={e => {

                    const newPassword = e.target.value

                    setUserDetails(prev => ({
                      ...prev,
                      password: newPassword
                    }))

                    setPassWordMatch(
                      newPassword === userDetails.cpassword
                    )

                  }}
                  type="password"
                  placeholder='New Password'
                  className='w-full border border-gray-300 rounded p-2'
                />

              </div>

              {/* Confirm Password */}
              <div className='mb-3 w-full px-5'>

                <input
                  value={userDetails.cpassword}
                  onChange={e => checkPasswordMathch(e.target.value)}
                  type="password"
                  placeholder='Confirm Password'
                  className='w-full border border-gray-300 rounded p-2'
                />

              </div>

              {!passWordMatch &&
                <div className='mb-3 text-yellow-500 text-sm'>
                  *Password and Confirm Password must be same
                </div>
              }

              {/* Bio */}
              <div className='mb-3 w-full px-5'>

                <input
                  value={userDetails.bio}
                  onChange={e =>
                    setUserDetails({
                      ...userDetails,
                      bio: e.target.value
                    })
                  }
                  type="text"
                  placeholder='Bio'
                  className='w-full border border-gray-300 rounded p-2'
                />

              </div>

              {/* Reset and Update */}
              <div className='flex justify-end w-full px-5 mt-5'>

                <button
                  onClick={handleReset}
                  className='bg-yellow-600 text-white py-2 px-3 rounded'
                >
                  RESET
                </button>

                <button
                  onClick={handleUpdateUser}
                  className='bg-green-600 text-white py-2 px-3 rounded ms-5'
                >
                  UPDATE
                </button>

              </div>

            </div>

          </div>

        </div>
      }

    </div>
  )
}

export default Edit
