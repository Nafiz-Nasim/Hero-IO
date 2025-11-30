import React from 'react'

export default function AppsCard({data}) {
    const {image,title,downloads,ratingAvg}=data
  return (
    <section className=' border-2 h-70 w-60 '>
<h3 className='mt-5  text-xl'>{data.title}</h3>
<div className="buttons flex items-center justify-between mx-5 my-10">

  <div className="d flex items-center justify-center gap-5">
    <img src="/src/assets/png/icon-downloads.png" className='h-5' alt="" /> <p>{downloads}</p>
  </div>
  <div className="s flex items-center justify-center gap-5">
    <img src="/src/assets/png/icon-ratings.png" className='h-5' alt="" /> <p>{ratingAvg}</p>
  </div>
</div>
    </section>
  )
}
