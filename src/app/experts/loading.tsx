import ContentLoader from "react-content-loader"

export default function ExpertsLoadingPage() {
  return (
    <div className="
      grid
      gap-4
      grid-cols-1
      md:grid-cols-[1fr_328px]
    ">
      <div>
        <h1 className="
          text-[28px]
          font-serif
          leading-none
          mb-[18px]
        ">
          Каталог экспертов
        </h1>

        <ContentLoader
          animate={true}
          speed={0.5}
          width={676}
          height={214}
          viewBox="0 0 676 214"
          backgroundColor="#FCF9F7"
          // foregroundColor="#ecebeb"
          foregroundColor="#f3f3f3"
          style={{background: '#EBE6F1', borderRadius: 10, marginBottom: 20}}
          className="animate-pulse-fast"
        >
          <rect x="16" y="16" rx="10" ry="10" width="182" height="182" /> 

          <circle cx="222" cy="25" r="6" />
          <rect x="235" y="20" width="98" height="10" />
          <rect x="600" y="16" rx="12" ry="12" width="60" height="24" />

          <rect x="214" y="45" width="140" height="18" />

          <rect x="214" y="92" width="444" height="10" />
          <rect x="214" y="112" width="390" height="10" />
          <rect x="214" y="132" width="340" height="10" />

          <rect x="214" y="158" rx="25" ry="25" width="200" height="40" /> 
        </ContentLoader>

        <ContentLoader
          speed={2}
          width={676}
          height={214}
          viewBox="0 0 676 214"
          backgroundColor="#FCF9F7"
          foregroundColor="#ecebeb"
          style={{background: '#EBE6F1', borderRadius: '10px', marginBottom: 20}}
          className="animate-pulse-fast"
        >
          <rect x="16" y="16" rx="10" ry="10" width="182" height="182" /> 

          <circle cx="222" cy="25" r="6" />
          <rect x="235" y="20" width="98" height="10" />
          <rect x="600" y="16" rx="12" ry="12" width="60" height="24" />

          <rect x="214" y="45" width="140" height="18" />

          <rect x="214" y="92" width="444" height="10" />
          <rect x="214" y="112" width="390" height="10" />
          <rect x="214" y="132" width="340" height="10" />

          <rect x="214" y="158" rx="25" ry="25" width="200" height="40" /> 
        </ContentLoader>

        <ContentLoader
          speed={2}
          width={676}
          height={214}
          viewBox="0 0 676 214"
          backgroundColor="#FCF9F7"
          foregroundColor="#ecebeb"
          style={{background: '#EBE6F1', borderRadius: '10px'}}
          className="animate-pulse-fast"
        >
          <rect x="16" y="16" rx="10" ry="10" width="182" height="182" /> 

          <circle cx="222" cy="25" r="6" />
          <rect x="235" y="20" width="98" height="10" />
          <rect x="600" y="16" rx="12" ry="12" width="60" height="24" />

          <rect x="214" y="45" width="140" height="18" />

          <rect x="214" y="92" width="444" height="10" />
          <rect x="214" y="112" width="390" height="10" />
          <rect x="214" y="132" width="340" height="10" />

          <rect x="214" y="158" rx="25" ry="25" width="200" height="40" /> 
        </ContentLoader>
      </div>

      <div className="hidden md:block pt-2">
        <h2  className="text-lg leading-none mb-[18px]">Специализация</h2>
        <ContentLoader
          speed={2}
          width={328}
          height={128}
          viewBox="0 0 328 128"
          backgroundColor="#eeecea"
          foregroundColor="#ecebeb"
          className="animate-pulse-fast"
        >
          <rect x="0" y="0" rx="16" ry="16" width="108" height="30" />
          <rect x="124" y="0" rx="16" ry="16" width="86" height="30" />

          <rect x="0" y="46" rx="16" ry="16" width="144" height="30" />
          <rect x="160" y="46" rx="16" ry="16" width="104" height="30" />

          <rect x="0" y="92" rx="16" ry="16" width="120" height="30" />
          <rect x="136" y="92" rx="16" ry="16" width="93" height="30" />
          <rect x="245" y="92" rx="16" ry="16" width="70" height="30" />
        </ContentLoader>

        <h2  className="text-lg leading-none mb-[18px] mt-[32px]">Категории</h2>
        <ContentLoader
          speed={2}
          width={328}
          height={128}
          viewBox="0 0 328 128"
          backgroundColor="#f3f3f3"
          foregroundColor="#ecebeb"
          className="animate-pulse-fast"
        >
          <rect x="0" y="0" rx="16" ry="16" width="175" height="30" />

          <rect x="0" y="46" rx="16" ry="16" width="150" height="30" />
          <rect x="166" y="46" rx="16" ry="16" width="130" height="30" />

          <rect x="0" y="92" rx="16" ry="16" width="95" height="30" />
          <rect x="111" y="92" rx="16" ry="16" width="97" height="30" />
          <rect x="224" y="92" rx="16" ry="16" width="80" height="30" />
        </ContentLoader>
      </div>
    </div>
  );
}
