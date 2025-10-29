import { useState } from 'react';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (event) => {
    // Update the searchTerm state here
    setSearchTerm(event.target.value);

    
  };

  const items = ['Apple', 'Banana', 'Orange', 'Grape', 'Mango'];




  

  // Filter items based on the search term
  
  const filteredItems = items.filter((item) =>
    
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );


  
  return (
    <div>
      <h1>Search App</h1>
      <Search searchTerm={searchTerm} onSearch={handleSearch} />
      <p>Searching for: {searchTerm}</p>





      
      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>


      
        ))}
      </ul>
    </div>
  );
}




function Search(props) {



  
  return (
    <div>
      <label htmlFor="search">Search: </label>
      <input
        id="search"
        type="text"
        value={props.searchTerm}         // Controlled input
        onChange={props.onSearch}        // Calls the parent's handler
      />
    </div>
  );
}
