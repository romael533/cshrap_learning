import React from 'react';
import {Link} from 'react-router-dom';
import user from '../images/user2.jpg';

const ContactDetails = (props) => {
    console.log(props);
    return (
        <div className="main">
            <div className="ui card centered">
                <div className="image">
                    <img src={user} alt="User" />
                </div>
                <div className="content">
                    <div className="header">romael</div>
                    <div className="description">romael@example.com</div>
                </div>
            </div>
        </div>
    );
}

export default ContactDetails;