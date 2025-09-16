import { Link } from "react-router-dom";
export const Navbar=()=>{
    const mystyle={backgroundColor:"gray",color:"black"}
    return(<div>
        <nav style={mystyle}>
            <Link to='/'>Home</Link> &nbsp;&nbsp;
            <Link to='/about'>About</Link> &nbsp;&nbsp;
            <Link to='/about/next'>Next Page</Link>&nbsp;&nbsp;
        </nav>
    </div>)
}