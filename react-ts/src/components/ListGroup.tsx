function ListGroup(){
    return (
        //cannot render the one more 
        //<h1> React.createElement("hi")
        //so the mulitple element not allowed
        
        <ul className="list-group">
  <li className="list-group-item">An item</li>
  <li className="list-group-item">A second item</li>
  <li className="list-group-item">A third item</li>
  <li className="list-group-item">A fourth item</li>
  <li className="list-group-item">And a fifth one</li>
</ul>
    );
}
export default ListGroup;