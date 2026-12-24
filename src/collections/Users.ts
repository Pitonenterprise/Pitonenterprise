import type { CollectionConfig } from 'payload'
import { isAdmin } from '../access'

// Admin/staff users, Payload's built-in auth powers the /admin login.
export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
    group: 'Settings',
  },
  // Must be explicit: Payload's default allows ANY signed-in user, including storefront
  // customers. (Creating the very first admin on an empty database still works.)
  access: {
    create: isAdmin,
    read: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    unlock: isAdmin,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      defaultValue: ['admin'],
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
    },
  ],
}
