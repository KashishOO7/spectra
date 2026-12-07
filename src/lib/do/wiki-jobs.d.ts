declare module '#spectra-wiki/jobs' {
  const jobs: Record<string, { id: string; note?: string; steps: string[] }>;
  export default jobs;
}
