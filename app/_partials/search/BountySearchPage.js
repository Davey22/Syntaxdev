"use client";
import { useState } from 'react';
import SearchBar from './SearchBar';
import BountyCard from './BountyCard';

const BountySearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const bounties = [
    {
      title: 'Blockchain Developer e-commerce ecosystem',
      due: 'due 1 week from ago',
      status: 'open',
      description: 'I have an ai app with thousands of users',
      username: 'SuleHokage',
      price: 500,
    },
    {
      title: 'Python Developer to Build RAG Pipeline ASAP',
      due: 'due 1 month from ago',
      status: 'open',
      description: 'We need a sophisticated RAG pipeline',
      username: '0days',
      price: 300,
    },
  ];

  const filteredBounties = bounties.filter((bounty) =>
    bounty.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <SearchBar onSearch={setSearchQuery} />
      <div className="grid grid-cols-1 md:grid-cols-3 py-5 gap-4">
        {filteredBounties.map((bounty, index) => (
          <BountyCard
            key={index}
            title={bounty.title}
            due={bounty.due}
            status={bounty.status}
            description={bounty.description}
            username={bounty.username}
            price={bounty.price}
          />
        ))}
      </div>
    </div>
  );
};

export default BountySearchPage;
