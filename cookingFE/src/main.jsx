
import {createBrowserRouter, RouterProvider } from 'react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Home from './views/homepage.jsx'
import NotFound from './views/notfound.jsx'
import AboutUs from './views/info_pages/aboutuspage.jsx'
//
import ChildCategory from './views/categoriea/childcategorypage.jsx'
import GrandChildCategory from './views/categoriea/grandchildcatetorypage.jsx'
import DishDetail from './views/dishdetailpage.jsx'
import Search from './views/searchPage.jsx'
import Category from './views/categoriea/categorypage.jsx'
import SubCategory from './views/categoriea/subcategorypage.jsx'
import Profile from './views/profile/profilepage.jsx'
import Login from './views/loginpage.jsx'
import Register from './views/registerpage.jsx'
import PostSubCategory from './views/categoriea/postSubCategorypage.jsx'
//
import CreateDish from './views/create_dish/createdishpage.jsx'
import Ingredient from './views/create_dish/indegrientpage.jsx'
import Instruction from './views/create_dish/instructionpage.jsx'
import NutrientFact from './views/create_dish/nutrientpage.jsx'
import DishMedia from './views/create_dish/dishmedia.jsx'
import DraftDish from './views/create_dish/craftdishpage.jsx'
//
import NewSletter from './views/newsletterpage.jsx'
//admin
import PostManager from './views/admin/post/postpage.jsx'
import DashBoard from './views/admin/dashboardpage.jsx'

//
const router = createBrowserRouter([
  //
  {path:'/',element:<Home/>},
  {path:'*',element:<NotFound/>},
  {path:'/about',element:<AboutUs/>},
  {path:'/search',element:<Search/>},
  //
  {path:'/category/:catId',element:<Category/>},
  //
  {path:'/subcategory/:subcatId',element:<SubCategory/>},
  {path:'/post/:subcatId', element:<PostSubCategory/>},
  //
  {path:'/childcategory/:childcatId',element:<ChildCategory/>},
  {path:'/grandchildcategory/:grandchildId',element:<GrandChildCategory/>},
  {path:'/dish/:dishId',element:<DishDetail/>},
  {path:'/dish/media/:dishId',element:<DishMedia/>},

  //
  {path:'/login',element:<Login/>},
  {path:'/register',element:<Register/>},
  //
  {path:'/profile',element:<Profile/>},
  {path:'/creation',element:<CreateDish/>},
  {path:'/creation/ingredient',element:<Ingredient/>},
  {path:'/creation/instruction',element:<Instruction/>},
  {path:'/creation/nutrient',element:<NutrientFact/>},
  {path:'/creation/draft',element:<DraftDish/>},
  
  //new
  {path:'/news',element:<NewSletter/>},

  //admin
  {path:'/post', element:<PostManager/>},
  {path:'/dashboard', element:<DashBoard/>}

])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
