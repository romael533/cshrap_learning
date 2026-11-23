import React, { useState, useEffect} from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import './App.css';
import Header from './Header';
import AddContact from './AddContact';
import ContactList from './ContactList';
import { v4 as uuidv4 } from 'uuid';
import ContactDetails from './ContactDetails';



function App() {
    const LOCAL_STORAGE_KEY = "contacts";
    // Load saved contacts synchronously as the initial state, so the save effect
    // below never runs with an empty list and overwrites localStorage on refresh.
    const [contacts, setContacts] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
            return Array.isArray(saved) ? saved : [];
        } catch {
            return [];
        }
    });

    const addContactHandler = (contact) => {
        console.log(contact);
        setContacts([...contacts, { id: uuidv4(), ...contact }]);
    };

    const removeContactHandler = (id) => {
        const newContactList = contacts.filter((contact) => {
            return contact.id !== id;
        });
        setContacts(newContactList);
    };

    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contacts));
    }, [contacts]);

  return (
    <div className="ui container"> 
    <Router>
        <Header />
        <Switch>
            <Route path="/" exact render={(props) => (<ContactList {...props} contacts={contacts} 
            getContactId={removeContactHandler}/>)} />
            <Route path="/add" render={(props) => (<AddContact {...props} addContactHandler={addContactHandler} />)} />
            <Route path="/contact/:id" component={ContactDetails} />
        </Switch>
    </Router>
        </div>
  );
}

export default App;