import { FormatQuote } from '@mui/icons-material'
import React from 'react'
import './CommentCard.css'
import Image, { StaticImageData } from 'next/image'

interface CommentCardProps {
  title: string
  name: string
  image: StaticImageData | string
  text: string
}

function CommentCard({title,name,image,text}: CommentCardProps) {
  return (
    <div className='comment'>
      <Image src={image} alt="comment image" className="comment__image" height={750} width={500} />
      <span className="comment__iconCont"><FormatQuote className='comment__icon'/></span>
      <div className="comment__textContainer">
        <div className="comment__cont">
          <h5 className="comment__title">{title}</h5>
          <p className="comment__p">{text}</p>
          <div className="comment__nameCont">
            <span className="comment__name">{name}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CommentCard