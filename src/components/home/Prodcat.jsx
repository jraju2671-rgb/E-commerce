import React,{ useState} from 'react'
import './Prodcat.css'
import { Link } from 'react-router-dom';
import electronics from '../Assets/elec.webp';
import cloth from '../Assets/cloth.webp';
import furniture from '../Assets/furniture.webp';
import book from '../Assets/book.webp';
import sport from '../Assets/sport.webp';
import jewe from './jewelleries.jpg'
import homeapp from '../Assets/homeappliances.webp';



const Prodcat = () => {
  const [menu,setMenu]=useState("");
  return (
    <div className="prodnav">
       {/* <h1>Product Categories</h1> */}
       <div className="prodlist">
        <ul className='proditems' type='none'>
            <li className="prod_cat_list" onClick={()=>{setMenu("Electronics")}}><Link className="link_list" to="/electronics"><spam><img  className="elecimg" src={electronics} alt="e" /></spam>Electronics</Link>{menu==="Electronics"?<hr/>:<></>}</li>
            <li className="prod_cat_list" onClick={()=>{setMenu("Clothing")}}><Link className="link_list" to="/clothing"><spam><img  className="elecimg" src={cloth} alt="e" /></spam>Clothing</Link> {menu==="Clothing"?<hr/>:<></>}</li>
            <li className="prod_cat_list" onClick={()=>{setMenu("Furniture")}}><Link className="link_list" to="/furniture"><spam><img  className="elecimg" src={furniture} alt="e" /></spam>Furniture</Link>{menu==="Furniture"?<hr/>:<></>}</li>
            <li className="prod_cat_list" onClick={()=>{setMenu("Books")}}><Link className="link_list" to="/books"><spam><img  className="elecimg" src={book} alt="e" /></spam>Books</Link>{menu==="Books"?<hr/>:<></>}</li>
            <li className="prod_cat_list" onClick={()=>{setMenu("Sports")}}><Link className="link_list" to="/sports"><spam><img  className="elecimg" src={sport} alt="e" /></spam>Sports</Link>{menu==="Sports"?<hr/>:<></>}</li>
            <li className="prod_cat_list" onClick={()=>{setMenu("Jewelleries")}}><Link className="link_list" to="/jewelleries"><spam><img  className="elecimg" src={jewe} alt="e" /></spam>Jewelleries</Link>{menu==="Jewelleries"?<hr/>:<></>}</li>
            <li className="prod_cat_list" onClick={()=>{setMenu("HomeAppliances")}}><Link className="link_list" to="/homeappliances"><spam><img  className="elecimg" src={homeapp} alt="e" /></spam>HomeAppliances</Link>{menu==="HomeAppliances"?<hr/>:<></>}</li>
            
        </ul>
       </div>
    </div>
  )
}

export default Prodcat