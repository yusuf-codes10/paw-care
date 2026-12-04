export const servicesService = {
  getAll: () =>
    $fetch<Service[]>(`/api/services`)
}
