import React from 'react';
import { useLoaderData } from 'react-router';
import NotFound from '../NotFound/NotFound';

const UserDetails = () => {
    const user = useLoaderData()
    const {name, email, phone, username, company, website, address, } = user
    
    return (
        <div>
            <h2>User Details here....</h2>
            <div className='user-box'>
                <h1>Name : {name}</h1>
                <h3>UserName : {username}</h3>
                <div style={{display : "flex", justifyContent : "center", alignItems: "center", fontSize:"15px", gap:"10px"}}>
                    <h5>Email : {email}</h5>
                    <h5>PhoneNumber : {phone}</h5>
                </div>
                <h5>Company Name: {company.name}</h5>
                <h5>Website: {website}</h5>
                <h5>Address : {address.city}</h5>
            </div>
        </div>
    );
};

export default UserDetails;