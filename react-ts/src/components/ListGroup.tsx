
function ListGroup(){
    let iteams=[
        'New York',
        'San Francisco',
        'Tokyo',
        'london',
        'Pairs'
    ];
    iteams=[];
   
    const getmessage=()=>{
        return  iteams.length==0?<p>no iteam found</p>:null;
    }
    return (
        //cannot render the one more 
        //<h1> React.createElement("hi")
        //so the mulitple element not allowed
        //iteam.length===0 && <p>not iteam found</p>
        //true && print
        //false && not print
      <>
      <h1>list</h1>
    
      {getmessage(1)}
        <ul className="list-group">
         {iteams.map(iteams=><li key={iteams}>{iteams}</li>)}
</ul>
</>
    );
}
export default ListGroup;