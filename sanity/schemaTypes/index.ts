import { type SchemaTypeDefinition } from 'sanity'
import { categoryType } from './categoryType'
import { moduleType } from './moduleType'
import { courseType } from './courseType'
import { lessonType } from './lessonType'
import { noteType } from './noteType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categoryType, courseType, lessonType, moduleType, noteType],
}
