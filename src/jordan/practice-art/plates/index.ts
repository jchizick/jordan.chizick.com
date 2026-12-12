import { BrandPlate, brandProjections } from './brand'
import { ProductPlate, productProjections } from './product'
import { FieldPlate, fieldProjections } from './field'

export const practicePlates = {
  brand: { title: 'Brand engineering', plate: BrandPlate, projections: brandProjections },
  product: { title: 'Product engineering', plate: ProductPlate, projections: productProjections },
  field: { title: 'Forward-deployed engineering', plate: FieldPlate, projections: fieldProjections },
}
