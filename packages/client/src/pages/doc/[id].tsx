import { useRouter } from 'next/router'
import EditorPage from '../../components/Editor/EditorPage'

const DocPage = () => {
  const router = useRouter()
  const { id } = router.query

  if (!id || typeof id !== 'string') return null

  return <EditorPage docId={id} />
}

export default DocPage
