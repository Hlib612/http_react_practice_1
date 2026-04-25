import React, {Component} from "react";
import axios from "axios";
axios.defaults.baseURL = 'https://jsonplaceholder.typicode.com';
const PeopleList = ({peoples}) =>{
    return(
        <ul>
            {peoples.map(({id , name , email}) =>(
                <li key={id}>
                    <p>{name}</p>
                    <p>{email}</p>
                </li>
            ))}
        </ul>
    )
}

export default class People extends Component{
    state ={
       peoples: [],
       isLoading: false
    }
    async componentDidMount(){
        this.setState({
            isLoading: true
        })
        const response = await axios.get('/users')
        this.setState({
            peoples: response.data,
            isLoading: false
        })
}
 render(){
        const {peoples, isLoading} = this.state;
        return(
            <>
            <div>
            {isLoading ? <p>Loading</p> : <PeopleList peoples={peoples}/>}
            </div>
            </>
        )
    }
}