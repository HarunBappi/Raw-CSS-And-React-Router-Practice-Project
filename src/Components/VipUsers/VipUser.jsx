import React from 'react';
import { Link } from 'react-router';

const VipUser = ({user}) => {
     const {id, name, email, phone} = user;
    return (
        <div className='user-box'>
            <h2>{name}</h2>
            <h4>{email}</h4>
            <p>{phone}</p>
            <Link to={`/user/${id}`}>
            <button className='styles-button'>Details</button>
            </Link>
        </div>
    );
};

export default VipUser;