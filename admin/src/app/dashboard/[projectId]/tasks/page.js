import React from 'react'
import Tasks from '@/app/components/Tasks'

const page = async ({ params }) => {
  const { projectId } = await params;
  console.log(projectId);

  return (
    <div>
      <Tasks projectId={projectId} />
    </div>
  );
};

export default page