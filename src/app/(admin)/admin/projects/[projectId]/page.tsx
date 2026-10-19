import AppPlaceholder from '@/components/shared/AppPlaceholder';

export default function Page({ params }: { params: { projectId: string } }) {
  return (
    <AppPlaceholder
      title={`Project ${params.projectId}`}
      plan={['Tasks and milestones', 'Change requests', 'Deliverables', 'Client approvals']}
    />
  );
}
