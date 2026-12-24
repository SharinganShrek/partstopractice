import VideoRequestForm from '../../components/VideoRequestForm';
import PageSection from '../../components/PageSection';

export default function SubmitPage() {
  return (
    <PageSection variant="cream" animate={false}>
      <div className="max-w-3xl">
        <VideoRequestForm />
      </div>
    </PageSection>
  );
}
