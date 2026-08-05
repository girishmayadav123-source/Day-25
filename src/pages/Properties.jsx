import { useState } from "react";
import "./Properties.css";

function Properties() {

  const properties = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      title: "Luxury Villa",
      location: "Hyderabad",
      price: "₹85 Lakhs",
      type: "Villa",
      details: "3 Beds | 2 Baths | 1800 sqft"
    },

    {
      id: 2,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      title: "Modern Apartment",
      location: "Chennai",
      price: "₹65 Lakhs",
      type: "Apartment",
      details: "2 Beds | 2 Baths | 1200 sqft"
    },

    {
      id: 3,
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
      title: "Family House",
      location: "Kurnool",
      price: "₹70 Lakhs",
      type: "House",
      details: "4 Beds | 3 Baths | 2200 sqft"
    }
  ];


  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");


  const filteredProperties = properties.filter((property) => {

    const searchMatch =
      property.title.toLowerCase()
      .includes(search.toLowerCase());


    const filterMatch =
      filter === "All" || property.type === filter;


    return searchMatch && filterMatch;

  });



  return (

    <section className="property-page">


      <div className="property-header">

        <h1>Explore Properties</h1>

        <p>
          Find your perfect home with our verified listings
        </p>


        <div className="search-area">

          <input
            type="text"
            placeholder="Search property..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />


          <select
            value={filter}
            onChange={(e)=>setFilter(e.target.value)}
          >

            <option>All</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>House</option>

          </select>


        </div>

      </div>



      <div className="property-list">


        {
          filteredProperties.map((property)=>(


            <div 
              className="property-card"
              key={property.id}
            >


              <div className="property-image">

                <img
                  src={property.image}
                  alt={property.title}
                />

              </div>



              <div className="property-content">


                <h2>
                  {property.title}
                </h2>


                <p>
                  📍 {property.location}
                </p>


                <h3>
                  {property.price}
                </h3>


                <span>
                  {property.details}
                </span>


                <button>
                  View Details
                </button>


              </div>


            </div>


          ))
        }


      </div>


    </section>

  );

}


export default Properties;