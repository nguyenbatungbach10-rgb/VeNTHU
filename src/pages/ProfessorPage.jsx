// VENTHU rates courses, not people, so professors have no page of their own.
// Old links to /professors/<id> open the list of courses that professor teaches.
// Owner: Quang
import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { getCatalog } from '../services/catalogService';
import { Loading } from '../components/Feedback';

export default function ProfessorPage() {
  const { professorId } = useParams();
  const [target, setTarget] = useState('');

  useEffect(() => {
    let active = true;
    getCatalog()
      .then(({ professorMap }) => {
        const name = professorMap[professorId]?.name;
        if (active) setTarget(name ? `/browse?q=${encodeURIComponent(name)}` : '/browse');
      })
      .catch(() => active && setTarget('/browse'));
    return () => {
      active = false;
    };
  }, [professorId]);

  return target ? <Navigate to={target} replace /> : <Loading />;
}
