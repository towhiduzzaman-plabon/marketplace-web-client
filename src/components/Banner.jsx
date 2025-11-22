import { Link } from "react-router-dom";

const Navbar = () => {


    return (
        <div
            className="hero min-h-screen"
            style={{
                backgroundImage: "url(https://i.ibb.co/6R3vL0Vz/close-up-image-programer-working-his-desk-office.jpg)",
            }}>
            <div className="hero-overlay"></div>
            <div className="hero-content text-neutral-content text-center">
                <div className="max-w-md">
                    <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
                    <p className="mb-5">
                      A Online jobs Marketplace.  Created By Towhiduzzaman Plabon.
                    </p>
                    <Link to="/login" className="btn btn-primary">Get Started</Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
