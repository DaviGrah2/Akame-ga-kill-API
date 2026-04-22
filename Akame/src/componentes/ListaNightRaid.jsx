import React from 'react'
import akameImg from '../assets/Akame.jpg'
import bulatImg from '../assets/Bulat.jpg'
import chelseaImg from '../assets/Chelsea.jpg'
import lubbockImg from '../assets/Lubbock.jpg'
import mineImg from '../assets/Mine.webp'
import sheeleImg from '../assets/Sheele.jpg'
import tatsumiImg from '../assets/Tatsumi.jpg'
import leoneImg from '../assets/Leone.jpg'

const ListaNightRaid = () => {
  const members = [
    { 
      name: 'Akame', 
      weapon: 'Murasame', 
      description: 'Leader of Night Raid, wielder of the cursed sword.', 
      image: akameImg,
      age: '17-18',
      birthday: 'Unknown',
      status: 'Alive'
    },
    { 
      name: 'Tatsumi', 
      weapon: 'Incursio', 
      description: 'Young assassin with great potential.', 
      image: tatsumiImg,
      age: '16-17',
      birthday: 'Unknown',
      status: 'Deceased'
    },
    { 
      name: 'Leone', 
      weapon: 'Lionel', 
      description: 'Strong and cheerful fighter.', 
      image: leoneImg,
      age: '20',
      birthday: 'Unknown',
      status: 'Deceased'
    },
    { 
      name: 'Mine', 
      weapon: 'Pumpkin', 
      description: 'Sniper with a fiery personality.', 
      image: mineImg,
      age: '17',
      birthday: 'Unknown',
      status: 'Deceased'
    },
    { 
      name: 'Lubbock', 
      weapon: 'Cross Tail', 
      description: 'Trap specialist.', 
      image: lubbockImg,
      age: '18',
      birthday: 'Unknown',
      status: 'Deceased'
    },
    { 
      name: 'Sheele', 
      weapon: 'Extase', 
      description: 'Gentle but deadly with her scissors.', 
      image: sheeleImg,
      age: '18',
      birthday: 'Unknown',
      status: 'Deceased'
    },
    { 
      name: 'Bulat', 
      weapon: 'Incursio (temporarily)', 
      description: 'old general, powerful warrior.', 
      image: bulatImg,
      age: '30',
      birthday: 'Unknown',
      status: 'Deceased'
    },
    { 
      name: 'Chelsea', 
      weapon: 'Gaea Foundation', 
      description: 'Shape-shifter assassin.', 
      image: chelseaImg,
      age: '17',
      birthday: 'Unknown',
      status: 'Deceased'
    }
  ]

  return (
    <section className="lista-night-raid">
      <h2>Members of Night Raid</h2>
      <div className="members-grid">
        {members.map((member, index) => (
          <div key={index} className="member-card">
            <img src={member.image} alt={member.name} className="member-image" />
            <h3>{member.name}</h3>
            <p><strong>Weapon:</strong> {member.weapon}</p>
            <p><strong>Age:</strong> {member.age}</p>
            <p><strong>Status:</strong> {member.status}</p>
            <p>{member.description}</p>
            <a href={member.fandomLink} target="_blank" rel="noopener noreferrer" className="learn-more">Learn more on MyAnimeList</a>
          </div>
        ))}
      </div>
    </section>
    
  )
}

export default ListaNightRaid