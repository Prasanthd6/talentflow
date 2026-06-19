import { Organization, IOrganization } from '../models/Organization.model';
import { generateSlug } from '../utils/formatters';

export class OrganizationRepository {
  async create(name: string): Promise<IOrganization> {
    let slug = generateSlug(name);
    let exists = await Organization.findOne({ slug });

    // Ensure slug uniqueness
    while (exists) {
      slug = generateSlug(name);
      exists = await Organization.findOne({ slug });
    }

    return Organization.create({ name, slug });
  }

  async findById(id: string): Promise<IOrganization | null> {
    return Organization.findById(id);
  }
}

export const organizationRepository = new OrganizationRepository();
