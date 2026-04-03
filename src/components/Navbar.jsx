import { Link, useLocation } from 'react-router-dom';

const NavBar = () => {
    const location = useLocation();

    const getLinkClass = (path) => {
        const baseClass = "px-4 py-2 font-semibold transition-colors duration-200";
        return location.pathname === path ? baseClass + "text-blue-400 border-b-2 border-blue-400" : baseClass + "text-gray-300 hover:text-white"
    }

    return (
        <nav className="bg-slate-900 text-white shadow-md">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <div className="text-xl font-bold tracking-wider">
                    <Link to="/" >Tier<span className="text-blue-500">LIST</span></Link>
                </div>
                <div className="flex gap-2">
                    <Link to="/" className={getLinkClass('/')}>
                        Board
                    </Link>
                    <Link to="/manage" className={getLinkClass('/manage')}>
                        Catalog
                    </Link>
                    <Link to="/add" className="ml-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded">
                        + Add Movie
                    </Link>
                </div>
            </div>
        </nav>
    )
}
export default NavBar;