import { serve } from 'srvx/node'
import { createNodeAdapter } from './adapter'

export const node = () => createNodeAdapter(serve)

export default node
