import apiService from "../Api/apiservice";

//registerAPI-called by auth component when register button clicked

export const registerAPI=async(userDetails)=>{
    return await apiService("POST",'/register',userDetails)
}
//loginAPI-called by auth component when register button clicked

export const loginAPI=async(userDetails)=>{
    return await apiService("POST",'/login',userDetails)
}
//googleloginAPI-called by auth component when register button clicked

export const googleloginAPI=async(userDetails)=>{
    return await apiService("POST",'/google-login',userDetails)
}

//updateUserAPI-called by edit component when update button clicked
export const updateUserAPI=async(userId,userDetails)=>{
    return await apiService("PUT",`/update/${userId}`,userDetails)
}

//addBookAPI-called by uploadBook component when upload button clicked
export const addBookAPI=async(bookDetails)=>{
    return await apiService("POST",`/books`,bookDetails)
}
//getHomeBookAPI-called by home component when component loaded
export const getHomeBooksAPI=async()=>{
    return await apiService("GET",`/home-books`,{})
}
//getAllBooksAPI-called by home component when component loaded
export const getAllBooksAPI=async(searchKey)=>{
    return await apiService("GET",`/all-books?search=${searchKey}`,{})  //query parametr it is used inly when search needed
}
//getUserBooksAPI-called by bookstatus component when component loaded
export const getUserBooksAPI=async()=>{
    return await apiService("GET",`/user-books`,{})
}
//getputchasedbook-called by home component when component loaded
export const getPurchasedBooksAPI=async()=>{
    return await apiService("GET",`/purchased-books`,{})
}

////deletebook-called by bookstatus component when delete button clicked
export const deleteBooksAPI=async(bookId)=>{
    return await apiService("DELETE",`/remove-books/${bookId}`,{})
}
////viewbookAPI-called by view component when component load
export const viewBookAPI=async(bookId)=>{
    return await apiService("GET",`/view/${bookId}`,{})
}
//admin side
//updateAdminSettingsAPI-called by Adminsettings component when update button clicked
export const updateAdminSettingsAPI = async (userId, userDetails) => {
    return await apiService("PUT", `/admin-settings/${userId}`, userDetails)
}

//adminAllBooksAPI-called by ad component when component load
export const adminAllBooksAPI=async()=>{
    return await apiService("GET",`/admin/all-books`,{})
}
//adminAllusersAPI-called by ad component when component load
export const adminAllUsersAPI=async()=>{
    return await apiService("GET",`/admin/all-users`,{})
}
//bookStatusAPI-called by ad component when component load
export const bookStatusAPI=async(bookId)=>{
    return await apiService("PUT",`/book-status/${bookId}`,{})
}
//buybookApi-called by ad component when component load
export const buyBookAPI=async(bookId)=>{
    return await apiService("PUT",`/book/buy/${bookId}`,{})
}
//generateAbstractAPI-called by upload component when title load
export const generateAbstractAPI=async(title)=>{
    return await apiService("POST",`/generate-ai`,{title})
}

