import { useState } from 'react';
import './App.css';

function App() {

const [ formData, setFormData] = useState
({ 
  firstName:"", lastName:"", email:"", country:"India",
  streetAddress:"", city:"", state:"", postalCode:"",
  comments:false, candidates:false, offres:false, pushNotifications:""
})

function changeHandler(event) 
{
  const { name, value, checked, type} = event.target;
  setFormData(( prev) => ({...prev, [name]:type==="checkbox" ? checked: value}) );
}

function submitHandler(event)
{
  event.preventDefault();

  console.log("Printing the value form Form data:");
  console.log(formData)
}

  return (

    <div className='flex flex-col items-center mt-2 bg-slate-500'>
      <form onSubmit={submitHandler}>

        <label htmlFor='firstName'>First name</label>
        <br/>
        <input 
        type="text"
        name="firstName"
        id='firstName'
        placeholder=''
        value={formData.firstName}
        onChange={changeHandler}
        className='outline'
        />
        <br/>


        <label htmlFor='lastName'>last name</label>
        <br/>
        <input
        type='text'
        name='lastName'
        id='lastName'
        placeholder=''
        value={formData.lastName}
        onChange={changeHandler}
        className='outline'
        />
        <br/>


        <label htmlFor='email'>Email Address</label>
        <br/>
        <input
        type='text'
        name='email'
        id='email'
        placeholder='Anbc@gmail.com'
        value={formData.email}
        onChange={changeHandler}
        className='outline'/>
         <br/>


        <label htmlFor='country'>Country</label>
        <br/>
        <select
        name='country'
        id='country'
        value={formData.country}
        onChange={changeHandler}
        className='outline'>

          <option>India</option>
          <option>USA</option>
          <option>UK</option>
          <option>Mexico</option>
        </select>
        <br/>


        <label htmlFor='streetAddress'>street Address</label>
        <br/>
        <input
        type='text'
        name='streetAddress'
        id='streetAddress'
        placeholder='V-523'
        value={formData.streetAddress}
        onChange={changeHandler}
        className='outline'
        />
        <br/>


        <label htmlFor='city'>City</label>
        <br/>
        <input
        type='text'
        name='city'
        id='city'
        placeholder='kolkata'
        value={formData.city}
        onChange={changeHandler}
        className='outline'
        />
        <br/>


        <label htmlFor='state'>State</label>
        <br/>
        <input
        type='text'
        name='state'
        id='state'
        placeholder='WestBengal'
        value={formData.state}
        onChange={changeHandler}
        className='outline'
        />
        <br/>


        <label htmlFor='postalCode'>Postal Code</label>
        <br/>
        <input
        type='text'
        name='postalCode'
        id='postalCode'
        placeholder='700098'
        value={formData.postalCode}
        onChange={changeHandler}
        className='outline'
        />


        <br/>
        <br/>
        <feildset>
          <legend>By Email</legend>
          <div className='flex'>
            <input
            type='checkbox'
            id='comments'
            name='comments'
            checked={formData.comments}
            onChange={changeHandler}
            />
             <div>
              <label>Comments</label>
              <p>Get Notified when someone posts a comments on  a posting.</p>
            </div>
          </div>


          <div className='flex'>
            <input
            type='checkbox'
            name='candidates'
            id='candidates'
            checked={formData.candidates}
            onChange={changeHandler}
            />
          <div>
            <label htmlFor='candidates'>Candidates</label>
            <p>Get notified when a candidate applies for a job.</p>
          </div>
          </div>


          <div className='flex'>
            <input
            type='checkbox'
            name='offers'
            id='offers'
            checked={formData.offres}
            onChange={changeHandler}
            />
            <div>
              <label htmlFor='offers'>Offers</label>
              <p>Get notified when a candidate accepts or rejects an offer.</p>
            </div>
          </div>
        </feildset>

        

        <br/>
        <br/>
        <feildset>
          <legend>Push Notifications</legend>
          <p>These are delevired via SMS on yoyu mobile number</p>
          <input
          type='radio'
          name='pushNotification'
          id='pushEverything'
          value='Everything'
          onChange={changeHandler}
          />
          <label htmlFor='notifications'>Everything</label>


          <br/>
          <input
          type='radio'
          name='pushNotification'
          id='pushEmail'
          value='Same as email'
          onChange={changeHandler}
          />
          <label htmlFor='notifications'>Same as Email</label>


          <br/>
          <input
          type='radio'
          name='pushNotifications'
          id='pushNothing'
          value='No push Notifications'
          onChange={changeHandler}
          />
          <label htmlFor='notifications'>No Push Notifications</label>


        </feildset>

        <button className='bg-blue-500 text-white font-bold rounded py-2 px-4 mx-10' >
          Save</button>
      </form>
    </div>
    
  );
}

export default App;
