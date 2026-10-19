import AppPlaceholder from '@/components/shared/AppPlaceholder';

export default function Page({ params }: { params: { projectId: string } }) {
  return (
    <AppPlaceholder
      title={`Project ${params.projectId}`}
      plan={['Kanban: completed / in progress / waiting / next', 'Feedback on screens', 'Approval center', 'Timeline']}
    />
  );
}
