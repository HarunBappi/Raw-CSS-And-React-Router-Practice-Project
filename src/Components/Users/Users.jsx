import React from 'react';
import { useLoaderData } from 'react-router';

const Users = () => {
    const data = useLoaderData()
    console.log(data)
    return (
        <div>
            <h2>Hi, I am a new user..</h2>
            <h3> Total Users {data.length}</h3>
        </div>
    );
};

export default Users;<h2>Hi, I am a new user..</h2>