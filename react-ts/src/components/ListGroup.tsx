
function ListGroup(){
    const iteams=[
        'New York',
        'San Francisco',
        'Tokyo',
        'london',
        'Pairs'
    ];
   
    return (
        //cannot render the one more 
        //<h1> React.createElement("hi")
        //so the mulitple element not allowed
      <>
        <ul className="list-group">
         {iteams.map(iteams=><li key={iteams}>{iteams}</li>)}
</ul>
</>
    );
}
export default ListGroup;