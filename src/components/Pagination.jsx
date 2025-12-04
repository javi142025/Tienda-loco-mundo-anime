import React from 'react';

export default function Pagination({ page=1, totalPages=1, onChange }) {
  const pages = Array.from({length: totalPages}, (_,i)=>i+1);
  if(totalPages <= 1) return null;
  return (
    <nav aria-label="paginador">
      <ul className="pagination">
        {pages.map(p=> <li key={p} className={`page-item ${p===page?'active':''}`}><button onClick={()=>onChange(p)} className="page-link">{p}</button></li>)}
      </ul>
    </nav>
  );
}
