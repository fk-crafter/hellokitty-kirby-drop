import { createFileRoute } from '@tanstack/react-router'
import { HelloKittyKirbyStage } from '../components/HelloKittyKirbyStage'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return <HelloKittyKirbyStage />
}
