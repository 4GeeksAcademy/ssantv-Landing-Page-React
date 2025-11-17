import React from "react";

//create your first component
const Hero = () => {

    return (
        <div className="container px-4 py-5 my-5 bg-secondary rounded">
            <h1 className="display-4 fw-medium">A Warm Welcome!</h1>
            <p className="lead">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis possimus rem enim libero hic consequuntur, eos placeat nostrum aspernatur nisi illum a totam ad temporibus odit, sint, quia praesentium doloremque.</p>
            <button type="button" className="btn btn-light btn-lg px-4 me-md-2 fw-bold">Call to Action!</button>
        </div>
    )
}
    ;

export default Hero;