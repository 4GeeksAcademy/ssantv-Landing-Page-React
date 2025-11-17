import rigoImage from "../../img/rigo-baby.jpg";

import Navbar from "./Navbar";
import Cards from "./Cards";
import Footer from "./Footer";
import Hero from "./Hero"


//create your first component
const Home = () => {

	return (
		<div>
			<Navbar />
			<Hero />
			<div className=" row justify-content-center gap-3">
				<Cards />
				<Cards />
				<Cards />
				<Cards />
			</div>
			<Footer/>
		</div>
	);
};

export default Home;