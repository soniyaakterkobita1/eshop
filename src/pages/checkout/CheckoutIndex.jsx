import React, { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { toast } from 'react-toastify'
import Container from '../../components/common/Container'
import ShopBreadCrumb from '../../components/common/ShopBreadCrumb'
import Newsletter from '../../components/common/Newsletter'
import { CartData } from '../../dummyData/ProductData'

const field = "w-full border border-line rounded-[10px] px-5 py-4 text-sm bg-white outline-none focus:border-brand"

const Label = ({text, required}) => (
  <label className='block font-poppins font-semibold text-sm mb-2'>{text} {required && <span className='text-brand'>*</span>}</label>
)

const CheckoutIndex = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', email: '', address: '', country: 'Indonesia', state: 'Kalimantan Timur', city: 'Samarinda', zip: '', notes: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const subTotal = CartData.reduce((sum, item) => sum + item.price * item.qty, 0)
  const shipping = 10

  const handleOrder = () => {
    if (!form.firstName || !form.lastName || !form.phone || !form.email || !form.address) {
      toast.error('Please fill in all required fields')
      return
    }
    toast.success('Order placed successfully!')
  }

  return (
    <div>
      <section className='py-8 md:py-12'>
        <Container>
          <ShopBreadCrumb items={[{label:'Home', url:'/'}, {label:'Cart', url:'/cart'}, {label:'Checkout'}]}/>
          <h1 className='mt-8 text-center font-poppins font-bold text-4xl md:text-5xl'>Checkout</h1>

          <div className='mt-8 flex justify-center items-center gap-4 md:gap-10 font-poppins font-semibold text-sm md:text-lg'>
            <div className='flex items-center gap-3 border-b-2 border-brand pb-2'>
              <span className='w-7 h-7 rounded-full bg-brand text-white text-xs flex items-center justify-center'>01</span> Information
            </div>
            <span className='text-ink/30'>Shipping</span>
            <span className='text-ink/30'>Payment</span>
          </div>

          <div className='mt-12 grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-8 lg:gap-14 items-start'>
            {/* বিলিং ফর্ম */}
            <div>
              <h2 className='font-poppins font-semibold text-2xl mb-6'>Billing Details</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                <div><Label text='First Name' required/><input name='firstName' value={form.firstName} onChange={handleChange} placeholder='Amelia Robert' className={field}/></div>
                <div><Label text='Last Name' required/><input name='lastName' value={form.lastName} onChange={handleChange} placeholder='Watson' className={field}/></div>
                <div><Label text='Phone Number' required/><input name='phone' value={form.phone} onChange={handleChange} placeholder='+123 456 7890' className={field}/></div>
                <div><Label text='Email Address' required/><input name='email' type='email' value={form.email} onChange={handleChange} placeholder='amelia.watson@eshop.com' className={field}/></div>
                <div className='md:col-span-2'><Label text='Address' required/><input name='address' value={form.address} onChange={handleChange} placeholder='Home Address, Auxiliary St. 12345, Anywhere State' className={field}/></div>
                {[['Country', 'country', ['Indonesia', 'Bangladesh', 'United States']], ['State', 'state', ['Kalimantan Timur', 'Dhaka', 'California']], ['City', 'city', ['Samarinda', 'Dhaka', 'Los Angeles']]].map(([label, name, options]) => (
                  <div key={name} className='relative'>
                    <Label text={label} required/>
                    <select name={name} value={form[name]} onChange={handleChange} className={`${field} appearance-none cursor-pointer`}>
                      {options.map((o) => <option key={o}>{o}</option>)}
                    </select>
                    <FiChevronDown className='absolute right-5 bottom-5 pointer-events-none'/>
                  </div>
                ))}
                <div><Label text='ZIP Code'/><input name='zip' value={form.zip} onChange={handleChange} placeholder='555555' className={field}/></div>
                <div className='md:col-span-2'><Label text='Order Notes'/><textarea name='notes' value={form.notes} onChange={handleChange} placeholder='Enter your order notes ...' rows='5' className={`${field} resize-none`}></textarea></div>
              </div>
            </div>

            {/* অর্ডার সামারি */}
            <div className='bg-soft rounded-[15px] p-5 md:p-6'>
              <h3 className='font-poppins font-semibold text-lg mb-5'>Order Summary</h3>
              {CartData.map((item) => (
                <div key={item.id} className='grid grid-cols-[1fr_30px_90px] gap-3 py-4 border-b border-ink/15 text-sm'>
                  <span className='text-ink/80'>{item.title}</span>
                  <span className='font-bold'>{item.qty}</span>
                  <span className='font-bold font-poppins text-right'>${(item.price * item.qty).toLocaleString('en-US')}.00</span>
                </div>
              ))}
              <div className='flex justify-between py-4 text-sm'>
                <span>Shipping Fee</span><span className='font-bold font-poppins'>${shipping}.00</span>
              </div>
              <div className='bg-white rounded-[10px] p-4'>
                <div className='flex justify-between items-center text-sm font-bold font-poppins'>
                  <span className='text-xs'>Total</span><span>${(subTotal + shipping).toLocaleString('en-US')}.00</span>
                </div>
                <button onClick={handleOrder} className='mt-4 w-full bg-brand text-white font-bold py-4 rounded-[10px] border border-brand hover:bg-white hover:text-brand transition-all duration-300 cursor-pointer'>Order Now</button>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <Newsletter type='form'/>
    </div>
  )
}

export default CheckoutIndex
