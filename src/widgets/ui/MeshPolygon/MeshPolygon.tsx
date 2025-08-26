// MeshPolygon.jsx
import './MeshPolygon.css';

const MeshPolygon = () => {
  return (
    <div className="mesh-container">
      <svg className="mesh-svg" width="100%" height="100%">
        <defs>
          <pattern
            id="grid"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 200 0 L 0 0 0 200"
              fill="none"
              stroke="rgba(200, 200, 200, 0.3)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
};

export default MeshPolygon;