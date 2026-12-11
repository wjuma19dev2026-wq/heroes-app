import { Stacks } from '@/components'
import { Breadcrumb } from '@/shared'

export default function SearchPage() {
  return (
    <>
      <Breadcrumb />
      <Stacks />

      <div className="mt-5 d-flex gap-3">
        <input
          type="search"
          className="form-control"
          placeholder="Busca heroes, villanos, poderes, teams ..."
        />
        <button className="btn bg-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-funnel"
            viewBox="0 0 16 16"
          >
            <path d="M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2z" />
          </svg>
          filters
        </button>
        <button className="btn bg-primary">
          {' '}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-sort-alpha-down"
            viewBox="0 0 16 16"
          >
            <path
              fill-rule="evenodd"
              d="M10.082 5.629 9.664 7H8.598l1.789-5.332h1.234L13.402 7h-1.12l-.419-1.371zm1.57-.785L11 2.687h-.047l-.652 2.157z"
            />
            <path d="M12.96 14H9.028v-.691l2.579-3.72v-.054H9.098v-.867h3.785v.691l-2.567 3.72v.054h2.645zM4.5 2.5a.5.5 0 0 0-1 0v9.793l-1.146-1.147a.5.5 0 0 0-.708.708l2 1.999.007.007a.497.497 0 0 0 .7-.006l2-2a.5.5 0 0 0-.707-.708L4.5 12.293z" />
          </svg>
          sort by name
        </button>
        <button className="btn bg-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-plus-lg"
            viewBox="0 0 16 16"
          >
            <path
              fill-rule="evenodd"
              d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"
            />
          </svg>{' '}
          add character
        </button>
      </div>

      <div className="mt-5">
        <div className="card">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <h3>Advance Filters</h3>
              <span>Clear All</span>
            </div>
            <div className="d-flex justify-content-start gap-3">
              <div id="team">
                <span>Team</span>
                <select className="form-control" name="team" id="team">
                  <option value="">All teams</option>
                </select>
              </div>
              <div id="category">
                <span>Category</span>
                <select className="form-control" name="team" id="team">
                  <option value="">All category</option>
                </select>
              </div>
              <div id="universe">
                <span>Universe</span>
                <select className="form-control" name="team" id="team">
                  <option value="">All universe</option>
                </select>
              </div>
              <div id="status">
                <span>Status</span>
                <select className="form-control" name="team" id="team">
                  <option value="">All status</option>
                </select>
              </div>
            </div>
            <div className="mt-3">
              <h5>Minimun Strength 0/10</h5>
              <input type="range" className="w-100" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
