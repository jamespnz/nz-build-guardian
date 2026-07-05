import { useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient'; // Ensure this path is correct

export const useProjectData = () => {
  const [project, setProject] = useState(null);
  const [checkpoints, setCheckpoints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjectState() {
      // 1. Fetch the specific project
      const { data: projectData } = await supabase
        .from('projects')
        .select('*')
        .eq('name', 'Auckland Waterfront Villa')
        .single();

      if (projectData) {
        setProject(projectData);
        
        // 2. Fetch associated checkpoints for State 2 (Foundation)
        const { data: checkpointData } = await supabase
          .from('quality_checkpoints')
          .select('*')
          .eq('project_id', projectData.id);
        
        setCheckpoints(checkpointData);
      }
      setLoading(false);
    }

    fetchProjectState();
  }, []);

  return { project, checkpoints, loading };
};