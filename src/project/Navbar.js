import { Link } from "react-router-dom";
export const Navbar=()=>{
    const mystyle={backgroundColor:"gray",color:"black"}
    return(<div>
        <nav style={mystyle}>
            <Link to='/'>About</Link> &nbsp;&nbsp;
            <Link to='/about'>Vision/Mission</Link> &nbsp;&nbsp;
            <Link to='/about/next'>Contact</Link>&nbsp;&nbsp;
        </nav>
    </div>)
}