function TableHeader(){
    //responsible for rendering head of table with proper columns
    return(
        <thead>
            <tr>
                <th>Name</th>
                <th>URL</th>
                <th>Remove</th>
            </tr>
        </thead>
    )
}

function TableBody(props){
    //responsible for rendering the data for our table
    const rows = props.linkData.map((row) => {
    return (
        <tr key={row.id}>
            <td>{row.name}</td>
            <td>
                <a href={row.url}>{row.url}</a>
            </td>
            <td>
                <button onClick={() => props.removeLink(row.id)}>Delete</button>
            </td>
        </tr>
    );
});

    return<tbody>{rows}</tbody>
}

function Table(props){
    
    return(
        //need to define table head and table body
        <table>
            <TableHeader/>
            <TableBody linkData={props.data} removeLink={props.removeLink}/>
        </table>
    )
}

export default Table
